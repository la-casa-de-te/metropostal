import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import test from "node:test"

const prefix = process.env.PAGES_BASE_PATH || ""
const read = path => readFileSync("public/" + path, "utf8")
const posts = path => JSON.parse(read("page-data/" + path + "/page-data.json")).result.data.allMdx.nodes
const blog = posts("blog")

test("the homepage shows the first five posts in blog index order", () => {
  assert.deepEqual(posts("index"), blog.slice(0, 5))
  const sorted = [...blog].sort((a, b) =>
    (b.frontmatter?.date ?? "").localeCompare(a.frontmatter?.date ?? "") ||
    a.fields.postPath.localeCompare(b.fields.postPath))
  assert.deepEqual(blog, sorted)
})

test("pages have a document language, one heading, and descriptive metadata", () => {
  for (const path of ["", "blog/", "about/", "404/",
    ...blog.map(post => post.fields.postPath.slice(1))]) {
    const html = read(path + "index.html")
    assert.match(html, /<html[^>]* lang="en"/, path)
    assert.match(html, /<meta name="description" content="[^"]+"/, path)
    assert.equal(html.match(/<h1\b/g)?.length, 1, path)
  }
})

test("the site header links home and the blog and About remain accessible", () => {
  const home = read("index.html")
  const header = home.match(/<header class="site-header">(.*?)<\/header>/)?.[1] ?? ""
  assert.deepEqual([...header.matchAll(/href="([^"]+)"/g)].map(([, href]) => href), [prefix + "/"])
  assert.match(header, /class="crest"/)
  assert.ok(home.includes(`href="${prefix}/blog/">All posts`))
  assert.ok(home.split("<footer>")[1]?.includes(`href="${prefix}/about/">About `))
})

test("Pages serves the 404 page and local resources under the site prefix", () => {
  const stylesheet = read("index.html").match(/href="([^"]+\.css)"/)?.[1]
  assert.ok(stylesheet)
  const css = read(stylesheet.slice(prefix.length + 1))
  for (const [, url] of css.matchAll(/url\(["']?(\/[^)"']+)/g)) {
    assert.ok(url.startsWith(prefix + "/"), url)
    assert.ok(existsSync("public" + url.slice(prefix.length)), url)
  }

  for (const file of ["404.html", "index.html", "blog/index.html", "about/index.html",
    ...blog.map(post => post.fields.postPath.slice(1) + "index.html")]) {
    const html = read(file)
    assert.ok(html.includes(`url(${prefix}/icons/crest.png)`), file)
    for (const [, url] of html.matchAll(/(?:href|src|poster)="(\/[^"]*)"/g)) {
      assert.ok(url.startsWith(prefix + "/"), file + " " + url)
      assert.ok(existsSync("public" + url.slice(prefix.length)), url)
    }
  }
})

test("app routes are unpublished", () => {
  for (const path of ["react-apps", "todo"]) {
    assert.equal(existsSync(`public/${path}/index.html`), false, path)
    assert.equal(existsSync(`public/page-data/${path}/page-data.json`), false, path)
  }
})

test("article illustrations survive MDX compilation and use responsive output", () => {
  for (const { fields } of blog) {
    const html = read(fields.postPath.slice(1) + "index.html")
    assert.ok(html.includes('<article class="blog-post" lang="' + fields.lang + '"'), fields.postPath)
    const stem = "src/posts/" + fields.postPath.slice(6, -1)
    const file = [".mdx", ".md", "/index.mdx", "/index.md"].map(ext => stem + ext).find(existsSync)
    const source = readFileSync(file, "utf8")
    const count = source.match(/<\w+Image alt=/g)?.length ?? 0
    assert.ok((html.match(/<img [^>]*data-srcset=/g)?.length ?? 0) >= count, fields.postPath)
    assert.doesNotMatch(html, /<img [^>]*src="\/metromental\//)
  }
})

test("post navigation links to adjacent entries in blog index order", () => {
  for (const [index, { fields }] of blog.entries()) {
    const html = read(fields.postPath.slice(1) + "index.html")
    const nav = html.match(/<nav[^>]*aria-label="Post navigation"[^>]*>(.*?)<\/nav>/)?.[1] ?? ""
    const links = [...nav.matchAll(/<a rel="(prev|next)"[^>]*href="([^"]+)"/g)]
      .map(([, rel, href]) => [rel, href])
    const expected = []
    if (blog[index - 1]) expected.push(["prev", prefix + blog[index - 1].fields.postPath])
    if (blog[index + 1]) expected.push(["next", prefix + blog[index + 1].fields.postPath])
    assert.deepEqual(links, expected, fields.postPath)
  }
})

test("only translated posts have language labels and reciprocal switch links", () => {
  const translations = new Map([
    ["/blog/sinestesia-english/", { name: "English", otherLang: "es", otherPath: "/blog/sinestesia-espanol/" }],
    ["/blog/sinestesia-espanol/", { name: "Español", otherLang: "en", otherPath: "/blog/sinestesia-english/" }],
  ])
  const index = read("blog/index.html").replaceAll("<!-- -->", "")
  for (const { fields } of blog) {
    const html = read(fields.postPath.slice(1) + "index.html").replaceAll("<!-- -->", "")
    const switcher = html.match(/<nav[^>]*aria-label="Post language"[^>]*>(.*?)<\/nav>/)?.[1]
    const translation = translations.get(fields.postPath)
    if (translation) {
      const title = `Sinestesia (${translation.name})`
      assert.ok(index.includes(`${title}</h2>`), fields.postPath)
      assert.ok(html.includes(`${title}</h1>`), fields.postPath)
      assert.ok(switcher?.includes(`href="${prefix}${translation.otherPath}"`), fields.postPath)
      assert.ok(switcher?.includes(`hrefLang="${translation.otherLang}"`), fields.postPath)
    } else {
      assert.equal(switcher, undefined, fields.postPath)
    }
  }
})
