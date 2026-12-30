import React from "react"
import { graphql, Link } from "gatsby"
import "@fontsource/lato/latin-400.css"
import "@fontsource/neuton/latin-700.css"
import { postLanguageNames, type PostLanguage } from "../lib/post-languages"

export type PostListData = {
  allMdx: {
    nodes: {
      translation: { id: string } | null
      fields: { lang: PostLanguage; postPath: string; title: string; wordCount: number; preview: string }
      frontmatter?: { date?: string; displayDate?: string; categories?: string[] }
    }[]
  }
}

export default function PostList({ posts, heading: Heading }: {
  posts: PostListData["allMdx"]["nodes"]
  heading: "h2" | "h3"
}) {
  return (
    <div className="entry-list">
      {posts.map(({ fields, frontmatter, translation }) => (
        <article key={fields.postPath}>
          <Link className="entry-card" to={fields.postPath}>
            <Heading lang={fields.lang}>
              {fields.title}{translation && ` (${postLanguageNames[fields.lang]})`}
            </Heading>
            <div className="entry-meta">
              {fields.wordCount} Words.
              {frontmatter?.date && (
                <>{" "}<time dateTime={frontmatter.date}>{frontmatter.displayDate}</time></>
              )}
              {frontmatter?.categories?.length ? " — " : null}
              {frontmatter?.categories?.join(" / ")}
            </div>
            {fields.preview && <p lang={fields.lang}>{fields.preview}</p>}
          </Link>
        </article>
      ))}
    </div>
  )
}

export const query = graphql`
  fragment PostCard on Mdx {
    translation { id }
    fields { lang postPath title wordCount preview }
    frontmatter {
      date(formatString: "YYYY-MM-DD")
      displayDate: date(formatString: "MMM D, YYYY", locale: "en")
      categories
    }
  }
`
