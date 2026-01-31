import type { Task, TaskStatus, TaskPriority } from "./types"

const STORAGE_KEY = "sistema-tarefas"

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}

export function getTasks(): Task[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) return []
  try {
    const tasks = JSON.parse(stored)
    return tasks.map((task: Task) => ({
      ...task,
      createdAt: new Date(task.createdAt),
      updatedAt: new Date(task.updatedAt),
    }))
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export function createTask(
  title: string,
  description: string,
  priority: TaskPriority
): Task {
  const now = new Date()
  return {
    id: generateId(),
    title,
    description,
    status: "todo",
    priority,
    createdAt: now,
    updatedAt: now,
  }
}

export function updateTask(
  tasks: Task[],
  id: string,
  updates: Partial<Pick<Task, "title" | "description" | "status" | "priority">>
): Task[] {
  return tasks.map((task) =>
    task.id === id
      ? { ...task, ...updates, updatedAt: new Date() }
      : task
  )
}

export function deleteTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((task) => task.id !== id)
}

export function filterTasks(
  tasks: Task[],
  status?: TaskStatus,
  priority?: TaskPriority,
  search?: string
): Task[] {
  return tasks.filter((task) => {
    if (status && task.status !== status) return false
    if (priority && task.priority !== priority) return false
    if (search) {
      const searchLower = search.toLowerCase()
      const matchesTitle = task.title.toLowerCase().includes(searchLower)
      const matchesDesc = task.description.toLowerCase().includes(searchLower)
      if (!matchesTitle && !matchesDesc) return false
    }
    return true
  })
}
