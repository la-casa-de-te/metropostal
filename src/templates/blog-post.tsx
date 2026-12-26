import React from "react"
import { graphql, type PageProps } from "gatsby"
import { GatsbyImage, type IGatsbyImageData } from "gatsby-plugin-image"
import Layout from "../components/Layout"

type Data = {
  mdx: {
    frontmatter?: {
      date?: string
      displayDate?: string
      hero?: { childImageSharp?: { gatsbyImageData: IGatsbyImageData } }
      heroAlt?: string
    }
  }
}
type PostProps = PageProps<Data, { title: string }>

export default function BlogPost({ data, pageContext, location, children }: PostProps) {
  const meta = data.mdx.frontmatter
  const image = meta?.hero?.childImageSharp?.gatsbyImageData
  return (
    <Layout pathname={location.pathname}>
      <article className="blog-post">
        <header className="blog-post-header">
          <h1>{pageContext.title}</h1>
          {meta?.date && <time dateTime={meta.date}>{meta.displayDate}</time>}
        </header>
        <div className="blog-post-content">
          {image && <GatsbyImage image={image} alt={meta?.heroAlt ?? ""} />}
          {children}
        </div>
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
        date(formatString: "YYYY-MM-DD")
        displayDate: date(formatString: "MMMM D, YYYY", locale: "en")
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
