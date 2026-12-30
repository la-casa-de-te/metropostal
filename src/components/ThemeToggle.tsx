import React, { useEffect, useState } from "react"

export default function ThemeToggle() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    setDark(document.documentElement.dataset.theme !== "light")
  }, [])

  function toggleTheme() {
    const nextTheme = dark ? "light" : "dark"
    document.documentElement.dataset.theme = nextTheme
    setDark(nextTheme === "dark")
    try {
      localStorage.setItem("metrolog.theme", nextTheme)
    } catch {
      // The choice still applies to this document when storage is unavailable.
    }
  }

  return (
    <button type="button" className="theme-toggle" aria-label="Dark mode"
      aria-pressed={dark} title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}>
      <span aria-hidden="true">{dark ? "☼" : "☾"}</span>
    </button>
  )
}
