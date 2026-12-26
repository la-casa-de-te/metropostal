import React, { useEffect, useRef, useState } from "react"
import type { PageProps } from "gatsby"
import SiteHead from "../components/SiteHead"
import Layout from "../components/Layout"
import "../styles/todo.css"

import {
  nextTaskId, persistTasks, readTasks, storageKey, type StorageStatus, type Task,
} from "../lib/tasks"

export default function TodoPage({ location }: PageProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [draft, setDraft] = useState("")
  const [storage, setStorage] = useState<StorageStatus>("loading")

  const snapshot = useRef<string | null>(null)

  function load(temporary: Task[]) {
    try {
      snapshot.current = localStorage.getItem(storageKey)
      const { tasks, damaged } = readTasks(snapshot.current, temporary)
      setTasks(tasks)
      if (damaged) setStorage("damaged")
      else if (temporary.length) save(tasks)
      else setStorage("saved")
    } catch {
      setStorage("read-error")
    }
  }

  useEffect(() => load([]), [])

  function save(next: Task[], onFailure: StorageStatus = "write-error") {
    try {
      const serialized = persistTasks(localStorage, snapshot.current, next)
      if (serialized === null) {
        setStorage("conflict")
        return
      }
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
    "read-error": "Could not read saved tasks. Edits are temporary. Restore access and retry to append these tasks to your saved list. Copy them before reloading.",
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
                onClick={event => {
                  const row = event.currentTarget.closest("li")
                  const neighbor = row?.nextElementSibling ?? row?.previousElementSibling
                  const target = neighbor?.querySelector("button") ?? row?.closest("section")?.querySelector("input")
                  update(tasks.filter(t => t.id !== task.id))
                  target?.focus()
                }}>
                Delete
              </button>
            </li>
          ))}
        </ul>
        <div role="status"><small>{storageMessage[storage]}</small></div>
        {(storage === "damaged" || storage === "replace-error") && (
          <button type="button" onClick={replaceDamagedData}>Replace damaged data</button>
        )}
        {storage === "read-error" && (
          <button type="button" onClick={() => load(tasks)}>Retry reading and merge tasks</button>
        )}
        {storage === "write-error" && (
          <button type="button" onClick={() => save(tasks)}>Retry saving</button>
        )}
      </section>
    </Layout>
  )
}

export const Head = () => (
  <SiteHead title="To-do list"
    description="Add, complete and delete tasks stored in this browser." />
)
