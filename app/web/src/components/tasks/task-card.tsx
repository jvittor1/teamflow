"use client";

import { Calendar } from "lucide-react";

import { PriorityBadge } from "@/components/shared/priority-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { formatDue } from "@/lib/dates";
import { isOverdue, userName, type Task } from "@/lib/mock/tasks";
import { cn } from "@/lib/utils";

type TaskCardProps = {
  task: Task;
  dragging: boolean;
  onOpen: () => void;
  onDragStart: () => void;
  onDragEnd: () => void;
};

export function TaskCard({
  task,
  dragging,
  onOpen,
  onDragStart,
  onDragEnd,
}: TaskCardProps) {
  const overdue = isOverdue(task);

  return (
    <div
      role="button"
      tabIndex={0}
      draggable
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      onDragStart={(e) => {
        // Firefox só inicia o drag se houver dados no dataTransfer.
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", task.id);
        onDragStart();
      }}
      onDragEnd={onDragEnd}
      className={cn(
        "bg-card text-card-foreground focus-visible:ring-ring cursor-grab space-y-2 rounded-lg p-3 text-sm shadow-xs transition outline-none",
        "hover:shadow-md focus-visible:ring-2 active:cursor-grabbing",
        dragging && "opacity-50",
      )}
    >
      <p className="font-medium">{task.title}</p>
      <div className="flex items-center gap-2">
        <PriorityBadge priority={task.priority} />
        <span
          suppressHydrationWarning
          className={cn(
            "flex items-center gap-1.5 text-xs",
            overdue ? "text-tf-danger" : "text-muted-foreground",
          )}
        >
          <Calendar className="size-4" />
          {formatDue(task.due)}
          {overdue && " (atrasada)"}
        </span>
        <span className="ml-auto">
          <UserAvatar
            id={task.assigneeId}
            name={userName(task.assigneeId)}
            size="sm"
          />
        </span>
      </div>
    </div>
  );
}
