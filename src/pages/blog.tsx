import SiteHead from "../components/SiteHead"
import Layout from "../components/Layout"
import React from "react"
import { graphql, type PageProps } from "gatsby"

import PostList, { type PostListData } from "../components/PostList"

export default function BlogPage({ data, location }: PageProps<PostListData>) {
  return (
    <Layout pathname={location.pathname} mainClassName="page listing-width">
      <h1>Blog</h1>
      <PostList posts={data.allMdx.nodes} heading="h2" />
    </Layout>
  )
}

export const Head = () => (
  <SiteHead title="Blog"
    description="Browse the complete collection of essays and poems in English and Spanish." />
)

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
