import Layout from "../components/Layout"
import React from "react"
import { graphql, Link, type PageProps } from "gatsby"

type Data = {
  allMdx: { nodes: { fields: { postPath: string; title: string } }[] }
}

export default function BlogPage({ data, location }: PageProps<Data>) {
  return (
    <Layout pathname={location.pathname}>
      <h1>Blog</h1>
      <ul>
        {data.allMdx.nodes.map(post => (
          <li key={post.fields.postPath}>
            <Link to={post.fields.postPath}>{post.fields.title}</Link>
          </li>
        ))}
      </ul>
    </Layout>
  )
}

export const Head = () => <title>Blog | Metrolog</title>

export const query = graphql`
  query BlogPage {
    allMdx(sort: { fields: { postPath: ASC } }, filter: { fields: { postPath: { ne: null } } }) {
      nodes {
        fields { postPath title }
      }
    }
  }
`
