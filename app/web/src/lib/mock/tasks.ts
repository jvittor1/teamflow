import type { Priority } from "@/components/shared/priority-badge";
import { todayISO } from "@/lib/dates";

export type Status = "todo" | "doing" | "done";

export const STATUS_LABEL: Record<Status, string> = {
  todo: "A fazer",
  doing: "Em andamento",
  done: "Concluído",
};

export type Task = {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  due: string; // AAAA-MM-DD
  assigneeId: string;
  creatorId: string;
  origin?: { channel: string; messageId: string; author: string; text: string };
  history: { userId: string; action: string; at: string }[];
};

export const users = [
  { id: "camila", name: "Camila Duarte" },
  { id: "rafael", name: "Rafael Lima" },
  { id: "julia", name: "Júlia Nogueira" },
  { id: "bruno", name: "Bruno Teixeira" },
  { id: "larissa", name: "Larissa Mota" },
];

export const currentUserId = "camila";
export const userName = (id: string) =>
  users.find((u) => u.id === id)?.name ?? "";

export const isOverdue = (t: Task) => t.status !== "done" && t.due < todayISO();

export const initialTasks: Task[] = [
  {
    id: "1",
    title: "Corrigir fluxo de autenticação",
    description:
      "Revisar a expiração do refresh token e o logout em múltiplas abas antes da release.",
    status: "doing",
    priority: "alta",
    due: "2026-12-04",
    assigneeId: "rafael",
    creatorId: "bruno",
    origin: {
      channel: "desenvolvimento",
      messageId: "2",
      author: "Bruno Teixeira",
      text: "Precisamos revisar o fluxo de autenticação antes da próxima release.",
    },
    history: [
      { userId: "bruno", action: "criou a tarefa", at: "Hoje, 09:30" },
      { userId: "bruno", action: "atribuiu a Rafael Lima", at: "Hoje, 09:30" },
      { userId: "rafael", action: "moveu para Em andamento", at: "Hoje, 09:48" },
    ],
  },
  {
    id: "2",
    title: "Revisar responsividade do dashboard",
    description: "Validar os breakpoints de tablet e mobile na nova versão.",
    status: "todo",
    priority: "media",
    due: "2026-12-02",
    assigneeId: "julia",
    creatorId: "camila",
    history: [
      { userId: "camila", action: "criou a tarefa", at: "Ontem, 17:10" },
    ],
  },
  {
    id: "3",
    title: "Implementar filtros de projetos",
    description: "Filtrar a lista de projetos por responsável, status e prazo.",
    status: "todo",
    priority: "alta",
    due: "2026-12-04",
    assigneeId: "camila",
    creatorId: "bruno",
    history: [{ userId: "bruno", action: "criou a tarefa", at: "Hoje, 10:35" }],
  },
  {
    id: "5",
    title: "Atualizar documentação da API",
    description: "Incluir os endpoints de tarefas e exemplos de autenticação.",
    status: "todo",
    priority: "baixa",
    due: "2026-11-30",
    assigneeId: "larissa",
    creatorId: "camila",
    history: [
      { userId: "camila", action: "criou a tarefa", at: "25 nov, 11:02" },
    ],
  },
  {
    id: "4",
    title: "Ajustar textos do onboarding",
    description: "Revisão de copy das três primeiras telas.",
    status: "done",
    priority: "baixa",
    due: "2026-11-27",
    assigneeId: "julia",
    creatorId: "bruno",
    history: [
      { userId: "julia", action: "concluiu a tarefa", at: "27 nov, 15:20" },
    ],
  },
];
