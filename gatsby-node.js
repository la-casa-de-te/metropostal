const path = require("node:path")

function prose(node) {
  if (node.type === "text" || node.type === "inlineCode") return node.value
  // Read only literal text from MDX expressions. Never evaluate author code here.
  if (node.type === "mdxFlowExpression" || node.type === "mdxTextExpression") {
    const expression = node.data?.estree?.body[0]?.expression
    if (expression?.type === "TemplateLiteral" && !expression.expressions.length) {
      return expression.quasis[0].value.cooked ?? ""
    }
    return typeof expression?.value === "string" ? expression.value : ""
  }
  if (node.name === "br" || node.type === "break") return " "
  return node.children?.map(prose).join(node.type === "paragraph" ? "" : " ") ?? ""
}

const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" })

function excerpt(text) {
  let prefix = ""
  let length = 0
  for (const { segment } of segmenter.segment(text)) {
    if (++length > 118) return prefix.replace(/\s+\S*$/, "") + "…"
    if (length < 118) prefix += segment
  }
  return text
}

exports.onCreateNode = async ({ node, getNode, actions }) => {
  if (node.internal.type !== "Mdx") return
  const file = getNode(node.parent)
  if (file?.sourceInstanceName !== "posts") return

  const { createProcessor } = await import("@mdx-js/mdx")
  const text = prose(createProcessor().parse(node.body)).replace(/\s+/g, " ").trim()
  const wordCount = text.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length ?? 0
  const preview = excerpt(text)
  const lang = ["Español", "es"].includes(node.frontmatter?.language) ? "es" : "en"
  actions.createNodeField({ node, name: "lang", value: lang })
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

exports.createPages = async ({ actions, graphql }) => {
  const template = path.resolve(__dirname, "src/templates/blog-post.tsx")
  const routes = new Set()
  const result = await graphql(`
    query PostRoutes {
      allMdx(
        sort: [
          { fields: { hasDate: DESC } }
          { frontmatter: { date: DESC } }
          { fields: { postPath: ASC } }
        ]
        filter: { fields: { postPath: { ne: null } } }
      ) {
        nodes {
          id
          internal { contentFilePath }
          fields { postPath title lang }
        }
      }
    }
  `)
  if (result.errors) throw result.errors[0]
  const posts = result.data.allMdx.nodes
  for (const [index, post] of posts.entries()) {
    if (routes.has(post.fields.postPath)) {
      throw new Error(`Duplicate post URL: ${post.fields.postPath}`)
    }
    routes.add(post.fields.postPath)
    actions.createPage({
      path: post.fields.postPath,
      component: `${template}?__contentFilePath=${post.internal.contentFilePath}`,
      context: {
        id: post.id,
        title: post.fields.title,
        previous: posts[index - 1]?.fields ?? null,
        next: posts[index + 1]?.fields ?? null,
      },
    })
  }
}

exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type Mdx implements Node {
      frontmatter: MdxFrontmatter
      fields: MdxFields
      translation: Mdx
    }
    type MdxFrontmatter {
      title: String
      translationGroup: String
      date: Date @dateformat
      categories: [String!]
      hero: File @fileByRelativePath
      heroAlt: String
    }
    type MdxFields {
      lang: String
      wordCount: Int
      preview: String
      postPath: String
      hasDate: Boolean
      title: String
    }
  `)
}

exports.createResolvers = ({ createResolvers }) => {
  createResolvers({
    Mdx: {
      translation: {
        resolve(source, args, { nodeModel }) {
          const group = source.frontmatter?.translationGroup
          if (!group || !source.fields?.postPath) return null

          return nodeModel.findOne({
            type: "Mdx",
            query: {
              filter: {
                frontmatter: { translationGroup: { eq: group } },
                fields: { postPath: { ne: null }, lang: { ne: source.fields.lang } },
              },
            },
          })
        },
      },
    },
  })
}
