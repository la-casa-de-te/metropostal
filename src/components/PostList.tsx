import React from "react"
import { graphql } from "gatsby"
import { postLanguageNames, type PostLanguage } from "../lib/post-languages"
import EntryList from "./EntryList"

export type PostListData = {
  allMdx: {
    nodes: {
      translation: { id: string } | null
      fields: { lang: PostLanguage; postPath: string; title: string; wordCount: number; preview: string }
      frontmatter?: { date?: string; displayDate?: string; categories?: string[] }
    }[]
  }
}

export default function PostList({ posts, heading }: {
  posts: PostListData["allMdx"]["nodes"]
  heading: "h2" | "h3"
}) {
  const entries = posts.map(({ fields, frontmatter, translation }) => ({
    lang: fields.lang,
    path: fields.postPath,
    title: fields.title,
    languageLabel: translation ? postLanguageNames[fields.lang] : undefined,
    description: fields.preview,
    metadata: (
      <>
        {fields.wordCount} Words.
        {frontmatter?.date && (
          <>{" "}<time dateTime={frontmatter.date}>{frontmatter.displayDate}</time></>
        )}
        {frontmatter?.categories?.length ? " — " : null}
        {frontmatter?.categories?.join(" / ")}
      </>
    ),
  }))

  return <EntryList entries={entries} heading={heading} />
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
