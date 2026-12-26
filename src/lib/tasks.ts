export type Task = { id: number; text: string; done: boolean }
export const storageKey = "metrolog.tasks.v1"

export type StorageStatus = "loading" | "saved" | "damaged" | "replace-error" | "conflict" | "read-error" | "write-error"

export function nextTaskId(used: Set<number>) {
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

export function readTasks(raw: string | null, temporary: Task[] = []) {
  let saved: unknown
  try {
    saved = JSON.parse(raw ?? "[]")
  } catch {
    saved = null
  }

  const valid = Array.isArray(saved) ? saved.filter(isTask) : []
  const damaged = !Array.isArray(saved) || valid.length !== saved.length
  const rows = [...valid, ...temporary]
  const used = new Set(rows.map(task => task.id))
  const seen = new Set<number>()
  let candidate = 1
  const tasks = rows.map(task => {
    if (!seen.has(task.id)) {
      seen.add(task.id)
      return task
    }
    while (used.has(candidate)) candidate++
    const id = candidate++
    used.add(id)
    return { ...task, id }
  })
  return { tasks, damaged }
}

export function persistTasks(storage: Storage, snapshot: string | null, tasks: Task[]) {
  if (storage.getItem(storageKey) !== snapshot) return null
  const serialized = JSON.stringify(tasks)
  storage.setItem(storageKey, serialized)
  return serialized
}
