import React from "react"
import { StaticImage } from "gatsby-plugin-image"
import { Link, type PageProps } from "gatsby"
import SiteHead from "../components/SiteHead"
import Layout from "../components/Layout"

export default function About({ location }: PageProps) {
  return (
    <Layout pathname={location.pathname}>
      <StaticImage className="about-crest" src="../assets/windmill-heraldic-crest.png"
        alt="Metrolog crest with red windmill sails on a blue and gold shield"
        width={224} placeholder="none" />
      <h1>Metrolog: Chivalry, Hubris, and the Ghost in the Circuit</h1>
      <p>Don Quixote saw giants where others saw windmills. Faust wanted to know
        everything and nearly signed away his soul. I think of both whenever a
        new machine asks me to accept its terms.</p>
      <p>Here I keep two records of that encounter. In the <Link to="/blog/">logbook</Link>,
        I write about who builds the machines and who gets to set their terms.
        In <Link to="/react-apps/">React Apps</Link>, I try my hand at building a few.</p>
      <section className="character-studies">
        <h2>Don Faust character studies</h2>
        <div className="study-grid">
          <StaticImage src="../assets/don-faust-unhelmeted-portrait.png"
            alt="Don Faust with white hair and a worn bronze collar"
            width={320} objectFit="contain" placeholder="none" />
          <StaticImage src="../assets/horned-helmet.png"
            alt="An engraved helmet with curved bronze horns and a dark plume"
            width={320} objectFit="contain" placeholder="none" />
          <StaticImage src="../assets/weathered-windmill-shield.png"
            alt="A pointed metal shield bearing a windmill amid tangled vines"
            width={320} objectFit="contain" placeholder="none" />
          <StaticImage src="../assets/gothic-longsword.png"
            alt="A slender longsword with an ornate crossguard and horned pommel"
            width={112} objectFit="contain" placeholder="none" />
        </div>
      </section>
    </Layout>
  )
}

export const Head = () => (
  <SiteHead title="About"
    description="Meet Don Faust and explore the ideas behind the logbook and its React apps." />
)
