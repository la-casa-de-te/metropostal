import React, { type PropsWithChildren } from "react"
import { Link } from "gatsby"
import Header from "./Header"
import "@fontsource/cinzel/latin-500.css"
import "@fontsource/cormorant-garamond/latin-500.css"
import "@fontsource/cormorant-garamond/latin-500-italic.css"
import "../styles/tailwind.css"
import "../styles/global.css"

export default function Layout({ children, home }: PropsWithChildren<{ home?: boolean }>) {
  return (
    <>
      <Header />
      <main className={home ? "home" : "page"}>{children}</main>
      <footer>
        <span>The Measure of the Machine; The Madness of the Soul</span>
        <Link to="/about/">About Metrolog</Link>
      </footer>
    </>
  )
}
