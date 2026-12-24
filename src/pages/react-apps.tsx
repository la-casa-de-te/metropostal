import React from "react"
import { Link } from "gatsby"
import Layout from "../components/Layout"

export default function ReactAppsPage() {
  return (
    <Layout>
      <h1>React Apps</h1>
      <ul>
        <li><Link to="/todo/">To-do list</Link> — Track tasks in your browser.</li>
      </ul>
    </Layout>
  )
}

export const Head = () => <title>React Apps | Metrolog</title>
