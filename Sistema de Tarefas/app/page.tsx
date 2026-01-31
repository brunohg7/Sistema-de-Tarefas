"use client"

import { useEffect, useState } from "react"
import { Plus } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { TaskList } from "@/components/task-list"
import { TaskDialog } from "@/components/task-dialog"
import { TaskFilters } from "@/components/task-filters"
import { TaskStats } from "@/components/task-stats"
import type { Task, TaskStatus, TaskPriority } from "@/lib/types"
import {
  getTasks,
  saveTasks,
  createTask,
  updateTask,
  deleteTask,
  filterTasks,
} from "@/lib/store"

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "all">("all")
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | "all">("all")

  useEffect(() => {
    setTasks(getTasks())
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      saveTasks(tasks)
    }
  }, [tasks, isLoaded])

  const filteredTasks = filterTasks(
    tasks,
    statusFilter === "all" ? undefined : statusFilter,
    priorityFilter === "all" ? undefined : priorityFilter,
    search || undefined
  )

  const handleCreate = () => {
    setEditingTask(null)
    setDialogOpen(true)
  }

  const handleEdit = (task: Task) => {
    setEditingTask(task)
    setDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setTasks((prev) => deleteTask(prev, id))
  }

  const handleStatusChange = (id: string, status: TaskStatus) => {
    setTasks((prev) => updateTask(prev, id, { status }))
  }

  const handleSave = (data: {
    title: string
    description: string
    priority: TaskPriority
    status?: TaskStatus
  }) => {
    if (editingTask) {
      setTasks((prev) =>
        updateTask(prev, editingTask.id, {
          title: data.title,
          description: data.description,
          priority: data.priority,
          status: data.status,
        })
      )
    } else {
      const newTask = createTask(data.title, data.description, data.priority)
      setTasks((prev) => [newTask, ...prev])
    }
  }

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Logo" width={28} height={28} />
            <span className="text-lg font-medium">Sistema de Tarefas</span>
          </div>
          <Button onClick={handleCreate} size="sm">
            <Plus className="mr-2 size-4" />
            Nova Tarefa
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6">
          <h2 className="text-xl font-medium">Minhas Tarefas</h2>
        </div>

        <div className="mb-6">
          <TaskStats tasks={tasks} />
        </div>

        <div className="mb-6">
          <TaskFilters
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
          />
        </div>

        <TaskList
          tasks={filteredTasks}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      </main>

      <TaskDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        task={editingTask}
        onSave={handleSave}
      />
    </div>
  )
}
