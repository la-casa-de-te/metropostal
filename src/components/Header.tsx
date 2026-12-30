import { useEffect, useState } from "react"
import { Link, withPrefix } from "gatsby"

export default function Header({ siteTitle }: { siteTitle: string }) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const scrollThreshold = 6
    let previousY = Math.max(0, window.scrollY)

    function handleScroll() {
      const maxY = document.documentElement.scrollHeight - window.innerHeight
      const y = Math.max(0, Math.min(window.scrollY, maxY))
      const delta = y - previousY

      if (y <= scrollThreshold) {
        setHidden(false)
      } else if (Math.abs(delta) >= scrollThreshold) {
        setHidden(delta > 0)
      } else {
        return
      }

      previousY = y
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="site-header" data-hidden={hidden || undefined}>
      <Link className="site-name" to="/">
        <span className="crest" aria-hidden="true"
          style={{ backgroundImage: `url(${withPrefix("/icons/crest.png")})` }} />
        {siteTitle}
      </Link>
    </header>
  )
}
