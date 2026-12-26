import React from "react"
import { graphql, useStaticQuery } from "gatsby"

export function useSiteTitle(): string {
  const { site } = useStaticQuery(graphql`
    query SiteTitle {
      site { siteMetadata { title } }
    }
  `)
  return site.siteMetadata.title
}

export default function SiteHead({ title, description, home }: {
  title: string
  description: string
  home?: boolean
}) {
  const site = useSiteTitle()
  return (
    <>
      <html lang="en" />
      <title>{home ? `${site} — ${title}` : `${title} | ${site}`}</title>
      <meta name="description" content={description || title} />
    </>
  )
}
