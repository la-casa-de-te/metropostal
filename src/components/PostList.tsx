import React from "react"
import { graphql, Link } from "gatsby"
import "@fontsource/lato/latin-400.css"
import "@fontsource/neuton/latin-700.css"

export type PostListData = {
  allMdx: {
    nodes: {
      fields: { postPath: string; title: string; wordCount: number; preview: string }
      frontmatter?: { date?: string; displayDate?: string; categories?: string[] }
    }[]
  }
}

export default function PostList({ posts, heading: Heading }: {
  posts: PostListData["allMdx"]["nodes"]
  heading: "h2" | "h3"
}) {
  return (
    <div className="post-list">
      {posts.map(({ fields, frontmatter }) => (
        <article key={fields.postPath}>
          <Link className="post-card" to={fields.postPath}>
            <Heading>{fields.title}</Heading>
            <div className="post-meta">
              {frontmatter?.date && (
                <time dateTime={frontmatter.date}>{frontmatter.displayDate}</time>
              )}
              {frontmatter?.date && frontmatter.categories?.length ? " — " : null}
              {frontmatter?.categories?.join(" / ")}
              <div>{fields.wordCount} {fields.wordCount === 1 ? "Word" : "Words"}</div>
            </div>
            {fields.preview && <p>{fields.preview}</p>}
          </Link>
        </article>
      ))}
    </div>
  )
}

export const query = graphql`
  fragment PostCard on Mdx {
    fields { postPath title wordCount preview }
    frontmatter {
      date(formatString: "YYYY-MM-DD")
      displayDate: date(formatString: "MMMM DD, YYYY", locale: "en")
      categories
    }
  }
`
