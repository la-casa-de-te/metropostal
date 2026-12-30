import React from "react"
import { Link } from "gatsby"
import { useSiteTitle } from "./SiteHead"

export default function Header() {
  const siteTitle = useSiteTitle()
  return (
    <header>
      <nav className="site-nav" aria-label="Main">
        <Link className="site-name" to="/">
          <span className="crest" aria-hidden="true" />
          {siteTitle}
        </Link>
        <Link to="/blog/" activeClassName="active" partiallyActive>Blog</Link>
        <Link to="/about/" activeClassName="active">About</Link>
      </nav>
    </header>
  )
}
