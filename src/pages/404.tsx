import React from "react"
import { Link } from "gatsby"
import Layout from "../components/Layout"

export default function NotFound() {
  return (
    <Layout pathname="/404/">
      <h1>Page not found</h1>
      <Link to="/">Browse all posts</Link>
    </Layout>
  )
}

export const Head = () => <title>Page not found | Metrolog</title>
