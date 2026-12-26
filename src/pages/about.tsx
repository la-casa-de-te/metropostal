import React from "react"
import { Link, type PageProps } from "gatsby"
import Layout from "../components/Layout"

export default function About({ location }: PageProps) {
  return (
    <Layout pathname={location.pathname}>
      <img className="seal" src="/icons/crest.png" alt="Metrolog crest with crossed windmill sails, gears, lance and quill" />
      <h1>Metrolog: Chivalry, Hubris, and the Ghost in the Circuit</h1>
      <p>Don Quixote saw giants where others saw windmills. Faust wanted to know
        everything and nearly signed away his soul. I think of both whenever a
        new machine asks me to accept its terms.</p>
      <p>Here I keep two records of that encounter. In the <Link to="/blog/">logbook</Link>,
        I write about who builds the machines and who gets to set their terms.
        In <Link to="/react-apps/">React Apps</Link>, I try my hand at building a few.</p>
    </Layout>
  )
}

export const Head = () => <title>About | Metrolog</title>
