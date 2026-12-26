import React, { useEffect, useState } from "react"
import type { PageProps } from "gatsby"
import Layout from "../components/Layout"
import "../styles/todo.css"

type Task = { id: number; text: string; done: boolean }
const storageKey = "metrolog.tasks.v1"

export default function TodoPage({ location }: PageProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [draft, setDraft] = useState("")
  const [temporary, setTemporary] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]")
      if (Array.isArray(saved)) {
        setTasks(saved.filter(t => typeof t?.text === "string" &&
          typeof t.id === "number" && typeof t.done === "boolean"))
      }
    } catch {
      setTemporary(true)
    }
  }, [])

  function update(next: Task[]) {
    setTasks(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setTemporary(false)
    } catch {
      setTemporary(true)
    }
  }

  function addTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    update([...tasks, { id: Date.now(), text, done: false }])
    setDraft("")
    event.currentTarget.querySelector("input")?.focus()
  }

  const remaining = tasks.filter(task => !task.done).length
  return (
    <Layout pathname={location.pathname}>
      <section className="todo">
        <h1>To-do list</h1>
        <form onSubmit={addTask}>
          <input aria-label="New task" placeholder="What needs doing?"
            value={draft} onChange={event => setDraft(event.target.value)} />
          <button disabled={!draft.trim()}>Add task</button>
        </form>
        <p role="status">
          {tasks.length ? `${remaining} of ${tasks.length} remaining` : "No tasks yet."}
        </p>
        <ul>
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
        <small>{temporary ? "Browser storage unavailable. Changes may be lost." : "Tasks are saved in this browser."}</small>
      </section>
    </Layout>
  )
}

export const Head = () => <title>To-do list | Metrolog</title>
