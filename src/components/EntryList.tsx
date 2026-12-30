import React, { type ReactNode } from "react"
import { Link } from "gatsby"
import "@fontsource/lato/latin-400.css"
import "@fontsource/neuton/latin-700.css"

export default function EntryList({ entries, heading: Heading }: {
  entries: { lang?: string; path: string; title: string; languageLabel?: string; description: string; metadata?: ReactNode }[]
  heading: "h2" | "h3"
}) {
  return (
    <div className="entry-list">
      {entries.map(({ lang, path, title, languageLabel, description, metadata }) => (
        <article key={path}>
          <Link className="entry-card" to={path}>
            <Heading lang={lang}>
              {title}{languageLabel && ` (${languageLabel})`}
            </Heading>
            {metadata && <div className="entry-meta">{metadata}</div>}
            {description && <p lang={lang}>{description}</p>}
          </Link>
        </article>
      ))}
    </div>
  )
}
