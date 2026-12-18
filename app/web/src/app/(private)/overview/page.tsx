import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { ChevronDown, Hash, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PriorityBadge } from "@/components/shared/priority-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import {
  allChannels,
  currentUser,
  myTasks,
  recentActivity,
  recentChannels,
  upcomingTasks,
  type OverviewTask,
} from "@/lib/mock/overview";

function Section({
  title,
  action,
  children,
}: {
  title: string;
  action?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <section className="bg-card rounded-sm border">
      <header className="flex items-center justify-between border-b px-4 py-3">
        <h2 className="text-sm font-semibold">{title}</h2>
        {action && (
          <Button variant="outline" size="sm">
            <Link href={action.href}>{action.label}</Link>
          </Button>
        )}
      </header>
      {children}
    </section>
  );
}

function TaskRow({
  task,
  showAssignee,
}: {
  task: OverviewTask;
  showAssignee?: boolean;
}) {
  return (
    <Link
      href={`/tasks?task=${task.id}`}
      className="hover:bg-muted focus-visible:bg-muted flex items-center gap-3 border-b px-4 py-3 text-sm transition-colors outline-none last:border-b-0"
    >
      {showAssignee && (
        <UserAvatar id={task.assignee.id} name={task.assignee.name} size="sm" />
      )}
      <span className="min-w-0 flex-1 truncate">{task.title}</span>
      {!showAssignee && <PriorityBadge priority={task.priority} />}
      <span
        className={
          task.overdue
            ? "text-tf-danger shrink-0 text-xs font-medium"
            : "text-muted-foreground shrink-0 text-xs"
        }
      >
        {task.overdue
          ? `Atrasada desde ${task.dueLabel}`
          : `Até ${task.dueLabel}`}
      </span>
    </Link>
  );
}

export default function Overview() {
  const overdueCount = upcomingTasks.filter((t) => t.overdue).length;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Olá, {currentUser.name.split(" ")[0]}
        </h1>
        <Suspense
          fallback={
            <p className="text-muted-foreground mt-1 text-sm">
              Você tem {myTasks.length}{" "}
              {myTasks.length === 1 ? "tarefa em aberto" : "tarefas em aberto"}{" "}
              e {overdueCount}{" "}
              {overdueCount === 1 ? "atrasada" : "atrasadas"} no workspace.
            </p>
          }
        >
          <TodaySummary taskCount={myTasks.length} overdueCount={overdueCount} />
        </Suspense>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            className="flex items-center gap-1 p-4"
            render={<Link href="/tasks?new=true" scroll={false} />}
            nativeButton={false}
          >
            <Plus />
            Criar tarefa
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" className="p-4" />}
            >
              <Hash />
              Abrir um canal
              <ChevronDown />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-72">
              {allChannels.map((c) => (
                <div key={c.slug}>
                  <DropdownMenuItem className="items-start">
                    <Link href={`/channels/${c.slug}`} className="p-1">
                      <div className="flex items-center gap-1">
                        <Hash className="mt-0.5" />
                        <span className="font-medium">{c.slug}</span>
                      </div>

                      <span className="text-muted-foreground text-xs">
                        {c.description}
                      </span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </div>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <div className="space-y-4">
          <Section
            title="Minhas tarefas"
            action={{ href: "/tasks", label: "Ver todas" }}
          >
            {myTasks.length > 0 ? (
              myTasks.map((t) => <TaskRow key={t.id} task={t} />)
            ) : (
              <p className="text-muted-foreground px-4 py-8 text-center text-sm">
                Nada pendente para você.
              </p>
            )}
          </Section>

          <Section title="Próximas do prazo">
            {upcomingTasks.map((t) => (
              <TaskRow key={t.id} task={t} showAssignee />
            ))}
          </Section>
        </div>

        <div className="space-y-4">
          <Section title="Canais recentes">
            {recentChannels.map((c) => (
              <Link
                key={c.slug}
                href={`/channels/${c.slug}`}
                className="hover:bg-muted focus-visible:bg-muted flex items-center gap-3 border-b px-4 py-2.5 text-sm transition-colors outline-none last:border-b-0"
              >
                <Hash className="text-muted-foreground size-4" />
                <span className="flex-1">{c.slug}</span>
                <span className="text-muted-foreground text-xs">
                  {c.lastActivity}
                </span>
              </Link>
            ))}
          </Section>

          <Section
            title="Atividade recente"
            action={{ href: "/activity", label: "Ver tudo" }}
          >
            {recentActivity.map((a) => (
              <div
                key={a.id}
                className="flex items-start gap-3 border-b px-4 py-2.5 text-sm last:border-b-0"
              >
                <UserAvatar
                  id={a.user.id}
                  name={a.user.name}
                  size="sm"
                  className="mt-0.5"
                />
                <p className="min-w-0">
                  <span className="font-medium">
                    {a.user.name.split(" ")[0]}
                  </span>{" "}
                  {a.text}
                  <span className="text-muted-foreground block text-xs">
                    {a.time}
                  </span>
                </p>
              </div>
            ))}
          </Section>
        </div>
      </div>
    </div>
  );
}

async function TodaySummary({
  taskCount,
  overdueCount,
}: {
  taskCount: number;
  overdueCount: number;
}) {
  await connection();

  const today = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  return (
    <p className="text-muted-foreground mt-1 text-sm">
      <span className="capitalize">{today}</span>. Você tem {taskCount}{" "}
      {taskCount === 1 ? "tarefa em aberto" : "tarefas em aberto"} e{" "}
      {overdueCount} {overdueCount === 1 ? "atrasada" : "atrasadas"} no
      workspace.
    </p>
  );
}
