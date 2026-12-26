import React from "react"
import { Link } from "gatsby"

export default function Header({ route }: { route: string }) {
  return (
    <header>
      <nav className="site-nav" aria-label="Main">
        <Link className="site-name" to="/">
          <span className="crest" aria-hidden="true" />
          Metrolog
        </Link>
        <Link to="/blog/" activeClassName="active" partiallyActive>Blog</Link>
        <span aria-hidden="true">✧</span>
        <Link to="/react-apps/" activeClassName="active" className={route === "/todo" ? "active" : undefined}>React Apps</Link>
      </nav>
    </header>
  )
}
