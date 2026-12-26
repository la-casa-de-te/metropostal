import Layout from "../components/Layout"
import React from "react"
import { StaticImage } from "gatsby-plugin-image"
import { graphql, Link, type PageProps } from "gatsby"

type Data = {
  allMdx: {
    nodes: {
      fields: { postPath: string; title: string }
      excerpt: string
      frontmatter?: { date?: string; displayDate?: string }
    }[]
  }
}

export default function BlogPage({ data, location }: PageProps<Data>) {
  return (
    <Layout pathname={location.pathname}>
      <h1>Blog</h1>
      <div className="illustrated-list">
        <ul>
          {data.allMdx.nodes.map(post => (
            <li key={post.fields.postPath}>
              <Link to={post.fields.postPath}>{post.fields.title}</Link>
              {post.frontmatter?.date && (
                <time dateTime={post.frontmatter.date}>{post.frontmatter.displayDate}</time>
              )}
              {post.excerpt && <p>{post.excerpt}</p>}
            </li>
          ))}
        </ul>
        <StaticImage src="../assets/spiral-astrolabe-lance.png"
          alt="" width={96} placeholder="none" />
      </div>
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
      nodes {
        fields { postPath title }
        excerpt(pruneLength: 118)
        frontmatter {
          date(formatString: "YYYY-MM-DD")
          displayDate: date(formatString: "MMMM D, YYYY", locale: "en")
        }
      }
    }
  }
`
