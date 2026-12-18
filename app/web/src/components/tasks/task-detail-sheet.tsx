import Link from "next/link";
import { MessageSquare } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { PriorityBadge } from "@/components/shared/priority-badge";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { formatDue } from "@/lib/dates";
import { isOverdue, userName, type Task } from "@/lib/mock/tasks";
import { useState } from "react";

type TaskDetailSheetProps = {
  task: Task | null;
  onClose: () => void;
  onComplete: (id: string) => void;
};

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="flex items-center gap-2">{children}</dd>
    </>
  );
}

export function TaskDetailSheet({
  task: current,
  onClose,
  onComplete,
}: TaskDetailSheetProps) {
  const [last, setLast] = useState<Task | null>(current);
  if (current && current !== last) setLast(current);
  const task = current ?? last;
  return (
    <Sheet open={!!current} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-md">
        {task && (
          <>
            <SheetHeader>
              <SheetTitle className="text-lg">{task.title}</SheetTitle>
              <SheetDescription>{task.description}</SheetDescription>
            </SheetHeader>

            <div className="space-y-6 px-4">
              {task.origin ? (
                <Link
                  href={`/channels/${task.origin.channel}?msg=${task.origin.messageId}`}
                  className="border-primary bg-muted hover:bg-accent block rounded-r-lg border-l-4 p-3 text-sm transition-colors"
                >
                  <span className="text-muted-foreground mb-1 flex items-center gap-1.5 text-xs">
                    <MessageSquare className="size-3.5" />
                    Criada a partir de uma mensagem em #{task.origin.channel}
                  </span>
                  <span className="font-medium">{task.origin.author}:</span>{" "}
                  {task.origin.text}
                  <span className="text-accent-foreground mt-1 block text-xs font-medium">
                    Abrir no chat
                  </span>
                </Link>
              ) : (
                <p className="bg-muted text-muted-foreground rounded-lg p-3 text-sm">
                  Criada manualmente, sem mensagem de origem.
                </p>
              )}

              <dl className="grid grid-cols-[100px_1fr] items-center gap-3 text-sm">
                <Field label="Status">
                  <StatusBadge status={task.status} />
                </Field>
                <Field label="Prioridade">
                  <PriorityBadge priority={task.priority} />
                </Field>
                <Field label="Responsável">
                  <UserAvatar
                    id={task.assigneeId}
                    name={userName(task.assigneeId)}
                    size="sm"
                  />
                  {userName(task.assigneeId)}
                </Field>
                <Field label="Criador">{userName(task.creatorId)}</Field>
                <Field label="Prazo">
                  <span
                    className={
                      isOverdue(task) ? "text-tf-danger font-medium" : undefined
                    }
                  >
                    {formatDue(task.due)}
                    {isOverdue(task) && " (atrasada)"}
                  </span>
                </Field>
              </dl>

              <div>
                <h3 className="mb-3 text-sm font-semibold">Histórico</h3>
                <ol className="space-y-3 text-sm">
                  {task.history.map((h, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="bg-border mt-2 size-2 shrink-0 rounded-full" />
                      <span>
                        <span className="font-medium">
                          {userName(h.userId).split(" ")[0]}
                        </span>{" "}
                        {h.action}
                        <span className="text-muted-foreground block text-xs">
                          {h.at}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <SheetFooter>
              {task.status === "done" ? (
                <StatusBadge status="done" className="rounded-md px-4 py-2" />
              ) : (
                <Button onClick={() => onComplete(task.id)} className={"py-4"}>
                  Concluir tarefa
                </Button>
              )}
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
