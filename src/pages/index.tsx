import React from "react"
import { graphql, Link, type PageProps } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

import SiteHead from "../components/SiteHead"
import Layout from "../components/Layout"

import PostList, { type PostListData } from "../components/PostList"

export default function HomePage({ data, location }: PageProps<PostListData>) {
  return (
    <Layout pathname={location.pathname} mainClassName="home">
      <div className="frontispiece">
        <StaticImage className="frontispiece-art" src="../assets/windmills.png" alt=""
          layout="fullWidth" loading="eager" placeholder="none" />
        <div className="inscription listing-width">
          <h1>Tilting at <em>Algorithmic Windmills</em></h1>
          <p>A Faustian Logbook for the Digital Wasteland</p>
        </div>
      </div>
      <section className="entries listing-width" aria-labelledby="latest-posts">
        <div className="section-heading flex items-baseline justify-between gap-3">
          <h2 id="latest-posts">Latest posts</h2>
          <Link to="/blog/">All posts →</Link>
        </div>
        <PostList posts={data.allMdx.nodes} heading="h3" />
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
      limit: 5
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
