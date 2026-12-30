module.exports = {
  pathPrefix: process.env.PAGES_BASE_PATH || "/",
  jsxRuntime: "automatic",
  siteMetadata: { title: "Metrolog" },
  plugins: [
    "gatsby-plugin-postcss",
    ...["assets", "posts"].map(name => ({
      resolve: "gatsby-source-filesystem",
      options: { name, path: `${__dirname}/src/${name}` },
    })),
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
    {
      resolve: "gatsby-plugin-mdx",
      options: { extensions: [".mdx", ".md"] },
    },
  ],
}
