import React from "react"
import { StaticImage } from "gatsby-plugin-image"
import type { PageProps } from "gatsby"
import SiteHead from "../components/SiteHead"
import Layout from "../components/Layout"
import EntryList from "../components/EntryList"

const apps = [
  { path: "/todo/", title: "To-do list", description: "Track tasks in your browser." },
]

export default function ReactAppsPage({ location }: PageProps) {
  return (
    <Layout pathname={location.pathname}>
      <h1>React Apps</h1>
      <EntryList entries={apps} heading="h2" />
      <StaticImage className="apps-illustration" src="../assets/don-faust-equipment-studies.png"
        alt="Four equipment sketches showing a chained grimoire, a glass vial, an hourglass, and a plated gauntlet"
        width={448} placeholder="none" />
    </Layout>
  )
}

export const Head = () => (
  <SiteHead title="React Apps"
    description="Explore small React applications, including a browser-based to-do list." />
)
