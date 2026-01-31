"use client"

import { ClipboardList } from "lucide-react"
import { TaskCard } from "@/components/task-card"
import type { Task, TaskStatus } from "@/lib/types"

interface TaskListProps {
  tasks: Task[]
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: TaskStatus) => void
}

export function TaskList({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card/50 py-16">
        <ClipboardList className="mb-4 size-12 text-muted-foreground/50" />
        <h3 className="mb-1 font-medium text-muted-foreground">
          Nenhuma tarefa encontrada
        </h3>
        <p className="text-sm text-muted-foreground/70">
          Crie uma nova tarefa para comecar
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  )
}
