"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TaskCard } from "@/components/tasks/task-card";
import { TaskDetailSheet } from "@/components/tasks/task-detail-sheet";
import {
  TaskFormDialog,
  type NewTask,
} from "@/components/tasks/task-form-dialog";
import { PRIORITY_LABEL } from "@/components/shared/priority-badge";
import { addDaysISO } from "@/lib/dates";
import {
  STATUS_LABEL,
  currentUserId,
  initialTasks,
  isOverdue,
  users,
  type Status,
  type Task,
} from "@/lib/mock/tasks";
import { cn } from "@/lib/utils";

const COLUMNS: Status[] = ["todo", "doing", "done"];
const NO_FILTERS = { query: "", assignee: "all", priority: "all", due: "all" };
const ASSIGNEE_FILTER_ITEMS: Record<string, string> = {
  all: "Todos os responsáveis",
  ...Object.fromEntries(users.map((user) => [user.id, user.name])),
};
const PRIORITY_FILTER_ITEMS: Record<string, string> = {
  all: "Qualquer prioridade",
  ...Object.fromEntries(
    (["alta", "media", "baixa"] as const).map((priority) => [
      priority,
      PRIORITY_LABEL[priority],
    ]),
  ),
};
const DUE_FILTER_ITEMS: Record<string, string> = {
  all: "Qualquer prazo",
  week: "Vence esta semana",
  late: "Atrasadas",
};

export function TasksBoard() {
  const router = useRouter();
  const params = useSearchParams();

  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filters, setFilters] = useState(NO_FILTERS);
  const [dragging, setDragging] = useState<string | null>(null);
  const [overColumn, setOverColumn] = useState<Status | null>(null);

  // O dialog e o painel são controlados pela URL: dá para compartilhar o link.
  const creating = params.get("new") === "true";
  const openTask = tasks.find((t) => t.id === params.get("task")) ?? null;
  const goTo = (qs = "") => router.push(`/tasks${qs}`, { scroll: false });

  const hasFilters = JSON.stringify(filters) !== JSON.stringify(NO_FILTERS);
  const visible = useMemo(() => {
    const weekEnd = addDaysISO(7);
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(filters.query.toLowerCase()) &&
        (filters.assignee === "all" || t.assigneeId === filters.assignee) &&
        (filters.priority === "all" || t.priority === filters.priority) &&
        (filters.due === "all" ||
          (filters.due === "late"
            ? isOverdue(t)
            : t.status !== "done" && t.due <= weekEnd)),
    );
  }, [tasks, filters]);

  function move(id: string, status: Status) {
    setTasks((all) =>
      all.map((t) =>
        t.id === id && t.status !== status
          ? {
              ...t,
              status,
              history: [
                ...t.history,
                {
                  userId: currentUserId,
                  action: `moveu para ${STATUS_LABEL[status]}`,
                  at: "Agora",
                },
              ],
            }
          : t,
      ),
    );
  }

  function create(data: NewTask) {
    setTasks((all) => [
      {
        ...data,
        id: String(Date.now()),
        status: "todo",
        creatorId: currentUserId,
        history: [
          { userId: currentUserId, action: "criou a tarefa", at: "Agora" },
        ],
      },
      ...all,
    ]);
    goTo();
  }

  const setFilter = (key: keyof typeof NO_FILTERS) => (value: string | null) =>
    setFilters((f) => ({ ...f, [key]: value ?? NO_FILTERS[key] }));

  return (
    <div className="mx-auto w-full max-w-6xl space-y-4 p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Acompanhe o que está em andamento e o que está chegando no prazo.
          </p>
        </div>
        <Button onClick={() => goTo("?new=true")} className={"p-4"}>
          <Plus />
          Criar tarefa
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="relative min-w-48 flex-1 sm:max-w-xs">
          <Search className="text-muted-foreground absolute top-2.5 left-2.5 size-4" />
          <Input
            aria-label="Buscar tarefa"
            placeholder="Buscar tarefa"
            className="rounded-sm py-4 pl-8"
            value={filters.query}
            onChange={(e) => setFilter("query")(e.target.value)}
          />
        </div>
        <Select
          items={ASSIGNEE_FILTER_ITEMS}
          value={filters.assignee}
          onValueChange={setFilter("assignee")}
        >
          <SelectTrigger
            aria-label="Responsável"
            className="w-52 rounded-sm py-4 normal-case"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os responsáveis</SelectItem>
            {users.map((u) => (
              <SelectItem key={u.id} value={u.id}>
                {u.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          items={PRIORITY_FILTER_ITEMS}
          value={filters.priority}
          onValueChange={setFilter("priority")}
        >
          <SelectTrigger
            aria-label="Prioridade"
            className="w-44 rounded-sm py-4 normal-case"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Qualquer prioridade</SelectItem>
            <SelectItem value="alta">Alta</SelectItem>
            <SelectItem value="media">Média</SelectItem>
            <SelectItem value="baixa">Baixa</SelectItem>
          </SelectContent>
        </Select>
        <Select
          items={DUE_FILTER_ITEMS}
          value={filters.due}
          onValueChange={setFilter("due")}
        >
          <SelectTrigger
            aria-label="Prazo"
            className="w-44 rounded-sm py-4 normal-case"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Qualquer prazo</SelectItem>
            <SelectItem value="week">Vence esta semana</SelectItem>
            <SelectItem value="late">Atrasadas</SelectItem>
          </SelectContent>
        </Select>
        {hasFilters && (
          <Button
            variant="destructive"
            className={"rounded-sm p-4"}
            onClick={() => setFilters(NO_FILTERS)}
          >
            Limpar filtros
          </Button>
        )}
      </div>

      <div className="grid auto-cols-[minmax(260px,1fr)] grid-flow-col gap-4 overflow-x-auto p-2 md:auto-cols-fr">
        {COLUMNS.map((status) => {
          const items = visible.filter((t) => t.status === status);
          return (
            <section
              key={status}
              aria-label={STATUS_LABEL[status]}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = "move";
                setOverColumn(status);
              }}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setOverColumn(null);
                }
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (dragging) move(dragging, status);
                setDragging(null);
                setOverColumn(null);
              }}
              className={cn(
                "bg-muted min-h-52 rounded-xl p-2",
                overColumn === status &&
                  "outline-primary outline-2 outline-dashed",
              )}
            >
              <h2 className="flex items-center gap-2 px-1.5 pt-1.5 pb-2.5 text-sm font-semibold">
                {STATUS_LABEL[status]}
                <span className="text-muted-foreground font-normal">
                  {items.length}
                </span>
              </h2>
              <div className="space-y-2">
                {items.map((t) => (
                  <TaskCard
                    key={t.id}
                    task={t}
                    dragging={dragging === t.id}
                    onOpen={() => goTo(`?task=${t.id}`)}
                    onDragStart={() => setDragging(t.id)}
                    onDragEnd={() => {
                      setDragging(null);
                      setOverColumn(null);
                    }}
                  />
                ))}
                {items.length === 0 && (
                  <p className="text-muted-foreground px-2 py-8 text-center text-sm">
                    {hasFilters
                      ? "Nenhuma tarefa com esses filtros"
                      : "Nenhuma tarefa aqui"}
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <TaskFormDialog
        open={creating}
        onClose={() => goTo()}
        onCreate={create}
      />
      <TaskDetailSheet
        task={openTask}
        onClose={() => goTo()}
        onComplete={(id) => move(id, "done")}
      />
    </div>
  );
}
