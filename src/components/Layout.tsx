import React, { type PropsWithChildren } from "react"
import { Link } from "gatsby"
import { useSiteTitle } from "./SiteHead"
import Header from "./Header"
import ThemeToggle from "./ThemeToggle"
import "../styles/tailwind.css"
import "../styles/global.css"

const pageMottos = new Map([
  ["", "The Measure of the Machine; The Madness of the Soul"],
  ["/about", "Every bargain leaves a mark in the ledger."],
  ["/blog", "The mills turn. The logbook stays open."],
  ["/react-apps", "Who winds the clock that governs us?"],
  ["/todo", "The gears keep turning after the bells fall silent."],
  ["/404", "Even an astrolabe can lose its bearings."],
])

const postMottos = [
  "The windmill turns. The knight keeps his vigil.",
  "By brass and candlelight, we reckon with the machine.",
  "The stars keep time beyond the reach of gears.",
]

export default function Layout({ children, home, pathname }: PropsWithChildren<{
  home?: boolean
  pathname: string
}>) {
  const route = pathname.replace(/\/$/, "")
  const motto = pageMottos.get(route) ?? postMottos[route.length % postMottos.length]

  const siteTitle = useSiteTitle()
  return (
    <>
      <Header route={route} />
      <main className={home ? "home" : "page"}>{children}</main>
      <footer>
        <span>{motto}</span>
        <div className="footer-actions">
          <Link to="/about/">About {siteTitle}</Link>
          <ThemeToggle />
        </div>
      </footer>
    </>
  )
}
