import { chartData } from "../src/lib/chart.ts"
import assert from "node:assert/strict"
import test from "node:test"
import hooks from "../gatsby-node.js"
import { nextTaskId, persistTasks, readTasks } from "../src/lib/tasks.ts"

const task = { id: 1, text: "Read", done: true }

test("damaged storage keeps recoverable tasks and marks the list unsafe to overwrite", () => {
  for (const raw of ["{", "null", "{}"]) {
    assert.deepEqual(readTasks(raw), { damaged: true, tasks: [] })
  }
  assert.deepEqual(readTasks(JSON.stringify([task, null])), { damaged: true, tasks: [task] })
  assert.deepEqual(readTasks(null), { damaged: false, tasks: [] })
})

test("retry merges temporary rows without stealing saved IDs", () => {
  const saved = [task, task, { ...task, id: 2 }]
  const temporary = { ...task, text: "Write", done: false }
  const { tasks } = readTasks(JSON.stringify(saved), [temporary])
  assert.deepEqual(tasks.map(row => row.id), [1, 3, 2, 4])
  assert.deepEqual(tasks[3], { ...temporary, id: 4 })
  assert.equal(nextTaskId(new Set(tasks.map(row => row.id))), 5)
})

test("a stale snapshot cannot replace another tab's changes", () => {
  let raw = null
  const storage = {
    getItem: () => raw,
    setItem: (_, value) => { raw = value },
  }
  const snapshot = persistTasks(storage, null, [task])
  assert.equal(snapshot, JSON.stringify([task]))
  assert.equal(persistTasks(storage, null, []), null)
  assert.equal(raw, snapshot)
  storage.setItem = () => { throw new Error("Quota exceeded") }
  assert.throws(() => persistTasks(storage, snapshot, []), /Quota exceeded/)
})

async function fields(body, relativePath = "notes/index.mdx", frontmatter = {}) {
  const fields = {}
  await hooks.onCreateNode({
    node: { internal: { type: "Mdx" }, body, frontmatter },
    getNode: () => ({ relativePath, sourceInstanceName: "posts" }),
    actions: { createNodeField: ({ name, value }) => { fields[name] = value } },
  })
  return fields
}

test("MDX includes literal text and formatting without running expressions", async () => {
  const result = await fields('A **short** line<br />ends.\n\n<pre>{`Me queman`}</pre>\n\n{missing()}')
  assert.equal(result.preview, "A short line ends. Me queman")
  assert.equal(result.wordCount, 6)
})

test("inline formatting preserves words while block boundaries separate them", async () => {
  const result = await fields("## Anti**hero**\n\nA <em>co<strong>author</strong></em>.\n\nAnother paragraph.")
  assert.equal(result.preview, "Antihero A coauthor. Another paragraph.")
  assert.equal(result.wordCount, 5)
})

test("preview limit includes the ellipsis and preserves whole graphemes", async () => {
  const text = "👩‍🚀".repeat(118)
  assert.equal((await fields(text)).preview, text)
  assert.equal((await fields(text + "a")).preview, "👩‍🚀".repeat(117) + "…")
  assert.equal((await fields("a".repeat(120))).preview.length, 118)
})

test("preview keeps a complete word at the cutoff", async () => {
  const boundary = "a".repeat(111) + " words"
  assert.equal((await fields(boundary + " continue")).preview, boundary + "…")
  assert.equal((await fields(boundary + "worth")).preview, "a".repeat(111) + "…")
})

test("post paths, language, fallback titles and dates", async () => {
  const folder = await fields("Hello")
  assert.equal(folder.title, "notes")
  assert.equal(folder.lang, "en")
  assert.equal(folder.hasDate, false)
  const flat = await fields("Hola", "notes.md", { language: "Español", date: "2025-02-01" })
  assert.equal(flat.lang, "es")
  assert.equal(flat.hasDate, true)
  assert.equal(folder.postPath, flat.postPath)
  await assert.rejects(fields("bad", "index.mdx"), /Rename/)
  await assert.rejects(hooks.createPages({
    actions: { createPage() {} },
    graphql: async () => ({
      data: { allMdx: { nodes: [flat, folder].map(fields => ({ fields, internal: {} })) } },
    }),
  }), /Duplicate post URL/)
})

test("ambiguous translation groups fail before Gatsby creates pages", async () => {
  const posts = ["first", "second"].map(slug => ({
    fields: { postPath: `/blog/${slug}/`, lang: "es" },
    frontmatter: { translationGroup: "essay" },
  }))
  await assert.rejects(hooks.createPages({
    actions: { createPage() { assert.fail("Pages must be validated before creation") } },
    graphql: async () => ({ data: { allMdx: { nodes: posts } } }),
  }), /Translation group "essay" has multiple es posts: \/blog\/first\/ and \/blog\/second\//)
})

test("charts retain zero and exclude invalid rows from the scale", () => {
  const invalid = { a: -1, b: NaN, c: Infinity, d: -Infinity }
  assert.equal(chartData({}).hasValues, false)
  assert.equal(chartData(invalid).hasValues, false)
  assert.equal(chartData({ zero: 0 }).hasValues, true)
  const { rows, maximum } = chartData({ zero: 0, high: 8, ...invalid })
  assert.equal(maximum, 8)
  assert.deepEqual(rows.map(row => row.value), [0, 8, null, null, null, null])
})
