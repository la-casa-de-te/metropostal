const path = require("node:path")

const inlineContainers = new Set([
  "paragraph", "heading", "emphasis", "strong", "link", "linkReference", "mdxJsxTextElement",
])
const previewLimit = 118
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" })
let proseProcessor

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
  return node.children?.map(prose).join(inlineContainers.has(node.type) ? "" : " ") ?? ""
}

function excerpt(text) {
  let prefix = ""
  let length = 0
  let nextSegment = ""
  for (const { segment } of segmenter.segment(text)) {
    length++
    if (length < previewLimit) {
      prefix += segment
    } else if (length === previewLimit) {
      nextSegment = segment
    } else {
      const end = /\s/.test(nextSegment) ? prefix : prefix.replace(/\s+\S+$/, "")
      return end.trimEnd() + "…"
    }
  }
  return text
}

exports.onCreateNode = async ({ node, getNode, actions }) => {
  if (node.internal.type !== "Mdx") return
  const file = getNode(node.parent)
  if (file?.sourceInstanceName !== "posts") return

  proseProcessor ??= import("@mdx-js/mdx").then(({ createProcessor }) => createProcessor())
  const processor = await proseProcessor
  const text = prose(processor.parse(node.body)).replace(/\s+/g, " ").trim()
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
          frontmatter { translationGroup }
        }
      }
    }
  `)
  if (result.errors) throw result.errors[0]
  const posts = result.data.allMdx.nodes
  const routes = new Set()
  const translationGroups = new Map()
  for (const { fields: { postPath, lang }, frontmatter } of posts) {
    if (routes.has(postPath)) {
      throw new Error(`Duplicate post URL: ${postPath}`)
    }
    routes.add(postPath)

    const group = frontmatter?.translationGroup
    if (!group) continue
    if (!translationGroups.has(group)) translationGroups.set(group, new Map())
    const versions = translationGroups.get(group)
    if (versions.has(lang)) {
      throw new Error(`Translation group "${group}" has multiple ${lang} posts: ${versions.get(lang)} and ${postPath}`)
    }
    versions.set(lang, postPath)
  }

  for (const [index, post] of posts.entries()) {
    actions.createPage({
      path: post.fields.postPath,
      component: `${template}?__contentFilePath=${post.internal.contentFilePath}`,
      context: {
        id: post.id,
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
