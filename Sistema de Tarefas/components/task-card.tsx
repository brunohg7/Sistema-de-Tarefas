"use client"

import React from "react"

import {
  CheckCircle2,
  Circle,
  Clock,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Task, TaskStatus } from "@/lib/types"
import { STATUS_LABELS, PRIORITY_LABELS } from "@/lib/types"

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: TaskStatus) => void
}

const statusIcons: Record<TaskStatus, React.ReactNode> = {
  todo: <Circle className="size-4" />,
  in_progress: <Clock className="size-4" />,
  completed: <CheckCircle2 className="size-4" />,
}

const priorityColors: Record<string, string> = {
  low: "bg-info/20 text-info border-info/30",
  medium: "bg-warning/20 text-warning border-warning/30",
  high: "bg-destructive/20 text-destructive border-destructive/30",
}

const statusColors: Record<TaskStatus, string> = {
  todo: "text-muted-foreground",
  in_progress: "text-warning",
  completed: "text-success",
}

export function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskCardProps) {
  const nextStatus: Record<TaskStatus, TaskStatus> = {
    todo: "in_progress",
    in_progress: "completed",
    completed: "todo",
  }

  return (
    <div className="group relative flex flex-col gap-3 rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/30 hover:bg-card/80">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => onStatusChange(task.id, nextStatus[task.status])}
            className={`mt-0.5 transition-colors hover:text-primary ${statusColors[task.status]}`}
            aria-label={`Alterar status para ${STATUS_LABELS[nextStatus[task.status]]}`}
          >
            {statusIcons[task.status]}
          </button>
          <div className="flex flex-col gap-1">
            <h3
              className={`font-medium leading-tight ${
                task.status === "completed"
                  ? "text-muted-foreground line-through"
                  : "text-foreground"
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {task.description}
              </p>
            )}
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 opacity-0 transition-opacity group-hover:opacity-100"
            >
              <MoreHorizontal className="size-4" />
              <span className="sr-only">Abrir menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(task)}>
              <Pencil className="mr-2 size-4" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => onDelete(task.id)}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="mr-2 size-4" />
              Excluir
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="flex items-center gap-2">
        <Badge
          variant="outline"
          className={`text-xs ${priorityColors[task.priority]}`}
        >
          {PRIORITY_LABELS[task.priority]}
        </Badge>
        <Badge variant="outline" className="text-xs">
          {STATUS_LABELS[task.status]}
        </Badge>
      </div>
    </div>
  )
}
