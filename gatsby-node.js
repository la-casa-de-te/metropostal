const path = require("node:path")

function prose(node) {
  if (node.type === "text" || node.type === "inlineCode") return node.value
  if (node.name === "br" || node.type === "break") return " "
  return node.children?.map(prose).join(node.type === "paragraph" ? "" : " ") ?? ""
}

exports.onCreateNode = async ({ node, getNode, actions }) => {
  if (node.internal.type !== "Mdx") return
  const file = getNode(node.parent)
  if (file?.sourceInstanceName !== "posts") return

  const { createProcessor } = await import("@mdx-js/mdx")
  const text = prose(createProcessor().parse(node.body)).replace(/\s+/g, " ").trim()
  const wordCount = text.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length ?? 0
  const preview = text.length > 118 ? text.slice(0, 118).replace(/\s+\S*$/, "") + "…" : text
  actions.createNodeField({ node, name: "wordCount", value: wordCount })
  actions.createNodeField({ node, name: "preview", value: preview })

  const stem = file.relativePath.replace(/\.mdx?$/, "")
  if (stem === "index") {
    throw new Error(`Rename src/posts/${file.relativePath} to a named post such as notes.mdx or notes/index.mdx`)
  }
  const slug = stem.replace(/\/index$/, "")
  actions.createNodeField({ node, name: "postPath", value: `/blog/${slug}/` })
  actions.createNodeField({ node, name: "hasDate", value: Boolean(node.frontmatter?.date) })
  actions.createNodeField({ node, name: "title", value: node.frontmatter?.title || path.basename(slug) })
}

exports.createPages = async ({ actions, getNodesByType }) => {
  const template = path.resolve(__dirname, "src/templates/blog-post.tsx")
  const routes = new Set()
  for (const post of getNodesByType("Mdx")) {
    if (!post.fields?.postPath) continue
    if (routes.has(post.fields.postPath)) {
      throw new Error(`Duplicate post URL: ${post.fields.postPath}`)
    }
    routes.add(post.fields.postPath)
    actions.createPage({
      path: post.fields.postPath,
      component: `${template}?__contentFilePath=${post.internal.contentFilePath}`,
      context: { id: post.id, title: post.fields.title },
    })
  }
}

exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type Mdx implements Node {
      frontmatter: MdxFrontmatter
      fields: MdxFields
    }
    type MdxFrontmatter {
      title: String
      date: Date @dateformat
      categories: [String!]
      hero: File @fileByRelativePath
      heroAlt: String
    }
    type MdxFields {
      wordCount: Int
      preview: String
      postPath: String
      hasDate: Boolean
      title: String
    }
  `)
}
