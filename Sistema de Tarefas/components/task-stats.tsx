"use client"

import { CheckCircle2, Circle, Clock, ListTodo } from "lucide-react"
import type { Task } from "@/lib/types"

interface TaskStatsProps {
  tasks: Task[]
}

export function TaskStats({ tasks }: TaskStatsProps) {
  const total = tasks.length
  const todo = tasks.filter((t) => t.status === "todo").length
  const inProgress = tasks.filter((t) => t.status === "in_progress").length
  const completed = tasks.filter((t) => t.status === "completed").length
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

  const stats = [
    {
      label: "Total",
      value: total,
      icon: ListTodo,
      color: "text-foreground",
      bgColor: "bg-secondary",
    },
    {
      label: "Pendentes",
      value: todo,
      icon: Circle,
      color: "text-muted-foreground",
      bgColor: "bg-secondary",
    },
    {
      label: "Em Progresso",
      value: inProgress,
      icon: Clock,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      label: "Concluidas",
      value: completed,
      icon: CheckCircle2,
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex items-center gap-3 rounded-lg border border-border bg-card p-4"
        >
          <div className={`rounded-md p-2 ${stat.bgColor}`}>
            <stat.icon className={`size-5 ${stat.color}`} />
          </div>
          <div>
            <p className="text-2xl font-semibold">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        </div>
      ))}
      <div className="col-span-2 flex items-center gap-3 rounded-lg border border-border bg-card p-4 sm:col-span-4">
        <div className="flex-1">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Progresso</span>
            <span className="font-medium">{completionRate}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full bg-success transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
