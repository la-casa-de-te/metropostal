import React from "react"
import { graphql, Link, type PageProps } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

import SiteHead from "../components/SiteHead"
import Layout from "../components/Layout"

import PostList, { type PostListData } from "../components/PostList"

export default function HomePage({ data, location }: PageProps<PostListData>) {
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
          <PostList posts={data.allMdx.nodes} heading="h3" />
          <StaticImage src="../assets/don-faust-armored-figure.png"
            alt="Don Faust in weathered armor and a tattered cloak, holding a spiral lance"
            width={320} placeholder="none" />
        </div>
      </section>
    </Layout>
  )
}

export const Head = () => (
  <SiteHead home title="Tilting at Algorithmic Windmills"
    description="A Faustian logbook for the digital wasteland. Read the latest essays and poems." />
)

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
      nodes { ...PostCard }
    }
  }
`
