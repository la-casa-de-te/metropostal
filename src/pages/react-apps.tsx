import React from "react"
import { Link, type PageProps } from "gatsby"
import Layout from "../components/Layout"

export default function ReactAppsPage({ location }: PageProps) {
  return (
    <Layout pathname={location.pathname}>
      <h1>React Apps</h1>
      <ul>
        <li><Link to="/todo/">To-do list</Link> — Track tasks in your browser.</li>
      </ul>
    </Layout>
  )
}

export const Head = () => <title>React Apps | Metrolog</title>
