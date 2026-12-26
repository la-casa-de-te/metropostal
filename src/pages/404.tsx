import React from "react"
import { StaticImage } from "gatsby-plugin-image"
import { Link } from "gatsby"
import SiteHead from "../components/SiteHead"
import Layout from "../components/Layout"

export default function NotFound() {
  return (
    <Layout pathname="/404/">
      <h1>Page not found</h1>
      <Link to="/blog/">Browse all posts</Link>
      <StaticImage className="lost-windmill" src="../assets/pixel-art-windmill.png"
        alt="" width={192} placeholder="none" />
    </Layout>
  )
}

export const Head = () => (
  <SiteHead title="Page not found"
    description="This page could not be found. Browse the full logbook." />
)
