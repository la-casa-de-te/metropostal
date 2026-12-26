import React from "react"
import { Link } from "gatsby"
import { useSiteTitle } from "./SiteHead"

export default function Header({ route }: { route: string }) {
  const siteTitle = useSiteTitle()
  return (
    <header>
      <nav className="site-nav" aria-label="Main">
        <Link className="site-name" to="/">
          <span className="crest" aria-hidden="true" />
          {siteTitle}
        </Link>
        <Link to="/blog/" activeClassName="active" partiallyActive>Blog</Link>
        <span aria-hidden="true">✧</span>
        <Link to="/react-apps/" activeClassName="active" className={route === "/todo" ? "active" : undefined}>React Apps</Link>
      </nav>
    </header>
  )
}
