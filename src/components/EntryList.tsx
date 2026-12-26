import React, { type ReactNode } from "react"
import { Link } from "gatsby"
import "@fontsource/lato/latin-400.css"
import "@fontsource/neuton/latin-700.css"

export default function EntryList({ entries, heading: Heading }: {
  entries: { path: string; title: string; description: string; metadata?: ReactNode }[]
  heading: "h2" | "h3"
}) {
  return (
    <div className="entry-list">
      {entries.map(({ path, title, description, metadata }) => (
        <article key={path}>
          <Link className="entry-card" to={path}>
            <Heading>{title}</Heading>
            {metadata && <div className="entry-meta">{metadata}</div>}
            {description && <p>{description}</p>}
          </Link>
        </article>
      ))}
    </div>
  )
}
