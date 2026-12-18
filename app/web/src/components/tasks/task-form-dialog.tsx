"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  PRIORITY_LABEL,
  type Priority,
} from "@/components/shared/priority-badge";
import { addDaysISO } from "@/lib/dates";
import { currentUserId, users } from "@/lib/mock/tasks";

export type NewTask = {
  title: string;
  description: string;
  assigneeId: string;
  priority: Priority;
  due: string;
};

function TaskForm({
  onCancel,
  onCreate,
}: {
  onCancel: () => void;
  onCreate: (t: NewTask) => void;
}) {
  const [form, setForm] = useState<NewTask>({
    title: "",
    description: "",
    assigneeId: currentUserId,
    priority: "media",
    due: addDaysISO(3),
  });
  const set = <K extends keyof NewTask>(key: K, value: NewTask[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  return (
    <>
      <div className="grid gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="task-title">Título</Label>
          <Input
            id="task-title"
            value={form.title}
            maxLength={90}
            placeholder="O que precisa ser feito?"
            className="px-2 py-4"
            onChange={(e) => set("title", e.target.value)}
          />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="task-desc">Descrição</Label>
          <Textarea
            id="task-desc"
            rows={4}
            value={form.description}
            placeholder="Contexto, critérios de aceite, links"
            onChange={(e) => set("description", e.target.value)}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label>Responsável</Label>
            <Select
              items={Object.fromEntries(
                users.map((user) => [user.id, user.name]),
              )}
              value={form.assigneeId}
              onValueChange={(v) => v && set("assigneeId", v)}
            >
              <SelectTrigger className="w-full py-4">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {users.map((u) => (
                  <SelectItem key={u.id} value={u.id}>
                    {u.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label>Prioridade</Label>
            <Select
              items={{
                baixa: PRIORITY_LABEL.baixa,
                media: PRIORITY_LABEL.media,
                alta: PRIORITY_LABEL.alta,
              }}
              value={form.priority}
              onValueChange={(v) => set("priority", v as Priority)}
            >
              <SelectTrigger className="w-full py-4 normal-case">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="baixa">Baixa</SelectItem>
                <SelectItem value="media">Média</SelectItem>
                <SelectItem value="alta">Alta</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="task-due">Prazo</Label>
          <Input
            id="task-due"
            type="date"
            value={form.due}
            onChange={(e) => set("due", e.target.value)}
            className="py-4 sm:w-48"
          />
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onCancel} className={"px-2 py-4"}>
          Cancelar
        </Button>
        <Button
          disabled={!form.title.trim()}
          onClick={() => onCreate(form)}
          className={"px-3 py-4"}
        >
          Criar tarefa
        </Button>
      </DialogFooter>
    </>
  );
}

type TaskFormDialogProps = {
  open: boolean;
  onClose: () => void;
  onCreate: (task: NewTask) => void;
};

export function TaskFormDialog({
  open,
  onClose,
  onCreate,
}: TaskFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Nova tarefa</DialogTitle>
          <DialogDescription>
            Defina o que precisa ser feito, quem faz e até quando.
          </DialogDescription>
        </DialogHeader>
        {/* O formulário só existe com o dialog aberto, então o estado reinicia a cada abertura. */}
        <TaskForm onCancel={onClose} onCreate={onCreate} />
      </DialogContent>
    </Dialog>
  );
}
