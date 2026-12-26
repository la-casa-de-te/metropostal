import React, { useEffect, useRef, useState } from "react"
import type { PageProps } from "gatsby"
import Layout from "../components/Layout"
import "../styles/todo.css"

type Task = { id: number; text: string; done: boolean }
const storageKey = "metrolog.tasks.v1"

type StorageStatus = "loading" | "saved" | "damaged" | "replace-error" | "conflict" | "read-error" | "write-error"

function nextTaskId(used: Set<number>) {
  let id = 1
  while (used.has(id)) id++
  return id
}

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) return false
  const task = value as Partial<Task>
  return typeof task.id === "number" && Number.isFinite(task.id) &&
    typeof task.text === "string" && typeof task.done === "boolean"
}

function readTasks(raw: string | null) {
  let saved: unknown
  try {
    saved = JSON.parse(raw ?? "[]")
  } catch {
    saved = null
  }

  const valid = Array.isArray(saved) ? saved.filter(isTask) : []
  const damaged = !Array.isArray(saved) || valid.length !== saved.length
  const used = new Set(valid.map(task => task.id))
  const seen = new Set<number>()
  const tasks = valid.map(task => {
    if (!seen.has(task.id)) {
      seen.add(task.id)
      return task
    }
    const id = nextTaskId(used)
    used.add(id)
    return { ...task, id }
  })
  return { tasks, damaged }
}

export default function TodoPage({ location }: PageProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [draft, setDraft] = useState("")
  const [storage, setStorage] = useState<StorageStatus>("loading")

  const snapshot = useRef<string | null>(null)

  useEffect(() => {
    try {
      snapshot.current = localStorage.getItem(storageKey)
      const { tasks, damaged } = readTasks(snapshot.current)
      setTasks(tasks)
      setStorage(damaged ? "damaged" : "saved")
    } catch {
      setStorage("read-error")
    }
  }, [])

  function save(next: Task[], onFailure: StorageStatus = "write-error") {
    try {
      if (localStorage.getItem(storageKey) !== snapshot.current) {
        setStorage("conflict")
        return
      }
      const serialized = JSON.stringify(next)
      localStorage.setItem(storageKey, serialized)
      snapshot.current = serialized
      setStorage("saved")
    } catch {
      setStorage(onFailure)
    }
  }

  function update(next: Task[]) {
    setTasks(next)
    if (storage === "saved" || storage === "write-error") save(next)
  }

  function replaceDamagedData() {
    if (window.confirm("Replace the damaged stored data with the tasks currently shown?")) {
      save(tasks, "replace-error")
    }
  }

  function addTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = draft.trim()
    if (!text || storage === "loading") return
    const id = nextTaskId(new Set(tasks.map(task => task.id)))
    update([...tasks, { id, text, done: false }])
    setDraft("")
    event.currentTarget.querySelector("input")?.focus()
  }

  const storageMessage: Record<StorageStatus, string> = {
    loading: "Loading saved tasks.",
    saved: "Tasks are saved in this browser.",
    conflict: "Saved tasks changed in another tab. Edits here are temporary. Copy your changes before reloading.",
    damaged: "Saved task data is damaged. Edits are temporary until you replace it.",
    "replace-error": "Could not replace the damaged data. Restore storage access and try again.",
    "read-error": "Could not read saved tasks. Edits are temporary. Restore storage access and reload.",
    "write-error": "Could not save tasks. Restore storage access and try again before reloading.",
  }

  const remaining = tasks.filter(task => !task.done).length
  return (
    <Layout pathname={location.pathname}>
      <section className="todo">
        <h1>To-do list</h1>
        <form onSubmit={addTask}>
          <input aria-label="New task" placeholder="What needs doing?"
            value={draft} onChange={event => setDraft(event.target.value)} />
          <button disabled={storage === "loading" || !draft.trim()}>Add task</button>
        </form>
        <p role="status">
          {tasks.length ? `${remaining} of ${tasks.length} remaining` : "No tasks yet."}
        </p>
        <ul role="list">
          {tasks.map(task => (
            <li key={task.id}>
              <label>
                <input type="checkbox" checked={task.done}
                  onChange={() => update(tasks.map(t =>
                    t.id === task.id ? { ...t, done: !t.done } : t
                  ))} />
                <span>{task.text}</span>
              </label>
              <button aria-label={`Delete ${task.text}`}
                onClick={() => update(tasks.filter(t => t.id !== task.id))}>
                Delete
              </button>
            </li>
          ))}
        </ul>
        <div role="status"><small>{storageMessage[storage]}</small></div>
        {(storage === "damaged" || storage === "replace-error") && (
          <button type="button" onClick={replaceDamagedData}>Replace damaged data</button>
        )}
        {storage === "write-error" && (
          <button type="button" onClick={() => save(tasks)}>Retry saving</button>
        )}
      </section>
    </Layout>
  )
}

export const Head = () => <title>To-do list | Metrolog</title>
