import type { Priority } from "@/components/shared/priority-badge";

// Dados fictícios. Troque pelas chamadas à API quando ela existir.
export type OverviewTask = {
  id: string;
  title: string;
  priority: Priority;
  dueLabel: string;
  overdue: boolean;
  assignee: { id: string; name: string };
};

export const currentUser = { id: "camila", name: "Camila Duarte" };

export const myTasks: OverviewTask[] = [
  {
    id: "3",
    title: "Implementar filtros de projetos",
    priority: "alta",
    dueLabel: "4 dez",
    overdue: false,
    assignee: currentUser,
  },
];

export const upcomingTasks: OverviewTask[] = [
  {
    id: "5",
    title: "Atualizar documentação da API",
    priority: "baixa",
    dueLabel: "30 nov",
    overdue: true,
    assignee: { id: "larissa", name: "Larissa Mota" },
  },
  {
    id: "2",
    title: "Revisar responsividade do dashboard",
    priority: "media",
    dueLabel: "2 dez",
    overdue: false,
    assignee: { id: "julia", name: "Júlia Nogueira" },
  },
  {
    id: "1",
    title: "Corrigir fluxo de autenticação",
    priority: "alta",
    dueLabel: "4 dez",
    overdue: false,
    assignee: { id: "rafael", name: "Rafael Lima" },
  },
];

export const recentChannels = [
  { slug: "desenvolvimento", lastActivity: "há 12 min" },
  { slug: "design", lastActivity: "há 2 h" },
  { slug: "produto", lastActivity: "ontem" },
];

export const allChannels = [
  { slug: "geral", description: "Avisos e conversas da empresa toda" },
  {
    slug: "desenvolvimento",
    description: "Código, releases e revisões técnicas",
  },
  {
    slug: "produto",
    description: "Roadmap, priorização e decisões de produto",
  },
  { slug: "design", description: "Interface, protótipos e identidade visual" },
  { slug: "suporte", description: "Dúvidas de clientes e incidentes" },
];

export const recentActivity = [
  {
    id: "a1",
    user: { id: "rafael", name: "Rafael Lima" },
    text: "moveu “Corrigir fluxo de autenticação” para Em andamento",
    time: "Hoje, 09:48",
  },
  {
    id: "a2",
    user: { id: "bruno", name: "Bruno Teixeira" },
    text: "mencionou você em #desenvolvimento",
    time: "Hoje, 10:31",
  },
  {
    id: "a3",
    user: { id: "bruno", name: "Bruno Teixeira" },
    text: "criou a tarefa “Corrigir fluxo de autenticação”",
    time: "Hoje, 09:30",
  },
];
