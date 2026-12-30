const React = require("react")
const { withPrefix } = require("gatsby")

exports.onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    React.createElement("script", {
      key: "theme",
      dangerouslySetInnerHTML: {
        __html: `
try {
  if (localStorage.getItem("metrolog.theme") === "light") {
    document.documentElement.dataset.theme = "light"
  }
} catch {}
`,
      },
    }),
    React.createElement("link", { key: "favicon", rel: "icon", href: withPrefix("/favicon.ico") }),
  ])
}
