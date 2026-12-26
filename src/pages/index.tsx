import React from "react"
import { graphql, Link, type PageProps } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

import Layout from "../components/Layout"

type Data = {
  allMdx: { nodes: { excerpt: string; fields: { postPath: string; title: string } }[] }
}

export default function HomePage({ data, location }: PageProps<Data>) {
  return (
    <Layout home pathname={location.pathname}>
      <section className="frontispiece">
        <StaticImage src="../assets/windmills.png" alt="An armored rider on a mechanical horse levels his lance at towering windmills under a crescent moon."
          layout="fullWidth" loading="eager" quality={94} placeholder="none" />
        <div className="inscription">
          <div className="ornament" aria-hidden="true">✦</div>
          <h1>Tilting at <em>Algorithmic Windmills</em></h1>
          <p>A Faustian Logbook for the Digital Wasteland</p>
        </div>
      </section>
      <section className="entries">
        <div className="section-heading flex items-center justify-between">
          <h2>From the Logbook</h2>
          <Link to="/blog/">All posts →</Link>
        </div>
        <div className="entries-with-art">
          <div>
            {data.allMdx.nodes.map(({ fields, excerpt }) => (
              <article key={fields.postPath}>
                <h3><Link to={fields.postPath}>{fields.title}</Link></h3>
                <p>{excerpt}</p>
              </article>
            ))}
          </div>
          <StaticImage src="../assets/don-faust-armored-figure.png"
            alt="Don Faust in weathered armor and a tattered cloak, holding a spiral lance"
            width={320} placeholder="none" />
        </div>
      </section>
    </Layout>
  )
}

export const Head = () => <title>Metrolog — Tilting at Algorithmic Windmills</title>

export const query = graphql`
  query HomePage {
    allMdx(
      limit: 3
      sort: [
        { fields: { hasDate: DESC } }
        { frontmatter: { date: DESC } }
        { fields: { postPath: ASC } }
      ]
      filter: { fields: { postPath: { ne: null } } }
    ) {
      nodes {
        excerpt(pruneLength: 118)
        fields { postPath title }
      }
    }
  }
`
