import { graphql, Link, type PageProps } from "gatsby"
import { GatsbyImage, type IGatsbyImageData } from "gatsby-plugin-image"
import SiteHead from "../components/SiteHead"
import Layout from "../components/Layout"
import { postLanguageNames, type PostLanguage } from "../lib/post-languages"

type Data = {
  mdx: {
    fields: { lang: PostLanguage; preview: string; title: string }
    translation: { fields: { lang: PostLanguage; postPath: string } } | null
    frontmatter?: {
      date?: string
      displayDate?: string
      hero?: { childImageSharp?: { gatsbyImageData: IGatsbyImageData } }
      heroAlt?: string
    }
  }
}
type AdjacentPost = { postPath: string; title: string; lang: PostLanguage }
type PostProps = PageProps<Data, {
  previous: AdjacentPost | null
  next: AdjacentPost | null
}>

export default function BlogPost({ data, pageContext, location, children }: PostProps) {
  const { previous, next } = pageContext
  const { fields, frontmatter: meta, translation } = data.mdx
  const image = meta?.hero?.childImageSharp?.gatsbyImageData
  return (
    <Layout pathname={location.pathname}>
      <article className="blog-post" lang={fields.lang}>
        <header className="blog-post-header">
          <h1>{fields.title}{translation && ` (${postLanguageNames[fields.lang]})`}</h1>
          {meta?.date && <time lang="en" dateTime={meta.date}>{meta.displayDate}</time>}
          {translation && (
            <nav aria-label="Post language" lang="en" className="mt-2 text-right">
              <span>Read in </span>
              <Link
                to={translation.fields.postPath}
                hrefLang={translation.fields.lang}
                lang={translation.fields.lang}
              >
                {postLanguageNames[translation.fields.lang]}
              </Link>
            </nav>
          )}
        </header>
        <div className="blog-post-content">
          {image && <GatsbyImage image={image} alt={meta?.heroAlt ?? ""} />}
          {children}
        </div>
        {(previous || next) && (
          <nav className="blog-post-nav blog-post-content" aria-label="Post navigation" lang="en">
            {([
              { rel: "prev", post: previous, arrow: "←", label: "Previous post" },
              { rel: "next", post: next, arrow: "→", label: "Next post" },
            ]).map(({ rel, post, arrow, label }) => post && (
              <Link key={rel} to={post.postPath} rel={rel}>
                <span aria-hidden="true">{arrow}</span>
                <span className="sr-only">{label}: </span>
                <span className="blog-post-nav-title" lang={post.lang}>{post.title}</span>
              </Link>
            ))}
          </nav>
        )}
      </article>
    </Layout>
  )
}

export const Head = ({ data }: Pick<PostProps, "data">) => (
  <SiteHead title={data.mdx.fields.title} description={data.mdx.fields.preview} />
)

export const query = graphql`
  query BlogPost($id: String!) {
    mdx(id: { eq: $id }) {
      fields { lang preview title }
      translation { fields { lang postPath } }
      frontmatter {
        date(formatString: "YYYY-MM-DD")
        displayDate: date(formatString: "MMMM D, YYYY", locale: "en")
        heroAlt
        hero {
          childImageSharp {
            gatsbyImageData(width: 704, layout: CONSTRAINED)
          }
        }
      }
    }
  }
`
