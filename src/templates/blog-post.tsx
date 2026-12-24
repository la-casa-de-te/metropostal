import React from "react"
import { graphql, type PageProps } from "gatsby"
import { GatsbyImage, type IGatsbyImageData } from "gatsby-plugin-image"
import Layout from "../components/Layout"

type Data = {
  mdx: {
    frontmatter?: {
      hero?: { childImageSharp?: { gatsbyImageData: IGatsbyImageData } }
      heroAlt?: string
    }
  }
}
type PostProps = PageProps<Data, { title: string }>

export default function BlogPost({ data, pageContext, children }: PostProps) {
  const meta = data.mdx.frontmatter
  const image = meta?.hero?.childImageSharp?.gatsbyImageData
  return (
    <Layout>
      <article>
        <h1>{pageContext.title}</h1>
        {image && <GatsbyImage image={image} alt={meta?.heroAlt ?? ""} />}
        {children}
      </article>
    </Layout>
  )
}

export const Head = ({ pageContext }: Pick<PostProps, "pageContext">) => (
  <title>{pageContext.title} | Metrolog</title>
)

export const query = graphql`
  query BlogPost($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        heroAlt
        hero {
          childImageSharp {
            gatsbyImageData(width: 704, layout: CONSTRAINED)
          }
        }
      }
    }
  }
`
