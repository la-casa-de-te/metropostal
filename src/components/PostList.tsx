import React from "react"
import { graphql } from "gatsby"
import EntryList from "./EntryList"

export type PostListData = {
  allMdx: {
    nodes: {
      fields: { lang: string; postPath: string; title: string; wordCount: number; preview: string }
      frontmatter?: { date?: string; displayDate?: string; categories?: string[] }
    }[]
  }
}

export default function PostList({ posts, heading }: {
  posts: PostListData["allMdx"]["nodes"]
  heading: "h2" | "h3"
}) {
  const entries = posts.map(({ fields, frontmatter }) => ({
    lang: fields.lang,
    path: fields.postPath,
    title: fields.title,
    description: fields.preview,
    metadata: (
      <>
        {frontmatter?.date && (
          <time dateTime={frontmatter.date}>{frontmatter.displayDate}</time>
        )}
        {frontmatter?.date && frontmatter.categories?.length ? " — " : null}
        {frontmatter?.categories?.join(" / ")}
        <div>{fields.wordCount} {fields.wordCount === 1 ? "Word" : "Words"}</div>
      </>
    ),
  }))

  return <EntryList entries={entries} heading={heading} />
}

export const query = graphql`
  fragment PostCard on Mdx {
    fields { lang postPath title wordCount preview }
    frontmatter {
      date(formatString: "YYYY-MM-DD")
      displayDate: date(formatString: "MMMM DD, YYYY", locale: "en")
      categories
    }
  }
`
