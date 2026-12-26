import Layout from "../components/Layout"
import React from "react"
import { graphql, type PageProps } from "gatsby"

import PostList, { type PostListData } from "../components/PostList"

export default function BlogPage({ data, location }: PageProps<PostListData>) {
  return (
    <Layout pathname={location.pathname}>
      <h1>Blog</h1>
      <PostList posts={data.allMdx.nodes} heading="h2" />
    </Layout>
  )
}

export const Head = () => <title>Blog | Metrolog</title>

export const query = graphql`
  query BlogPage {
    allMdx(
      sort: [
        { fields: { hasDate: DESC } }
        { frontmatter: { date: DESC } }
        { fields: { postPath: ASC } }
      ]
      filter: { fields: { postPath: { ne: null } } }
    ) {
      nodes { ...PostCard }
    }
  }
`
