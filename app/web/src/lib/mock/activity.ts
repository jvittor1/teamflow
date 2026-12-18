export type ActivityItem = {
  id: string;
  userId: string;
  verb: string; // "moveu", "criou a tarefa", ...
  target?: string;
  rest?: string; // continuação depois do alvo
  time: string;
};

export type ActivityGroup = {
  label: string;
  items: ActivityItem[];
};

export const activityGroups: ActivityGroup[] = [
  {
    label: "Hoje",
    items: [
      {
        id: "a1",
        userId: "rafael",
        verb: "moveu",
        target: "Corrigir fluxo de autenticação",
        rest: "para In progress",
        time: "Hoje, 09:48",
      },
      {
        id: "a2",
        userId: "bruno",
        verb: "mencionou você em #desenvolvimento",
        time: "Hoje, 10:31",
      },
      {
        id: "a3",
        userId: "bruno",
        verb: "criou a tarefa",
        target: "Corrigir fluxo de autenticação",
        time: "Hoje, 09:30",
      },
    ],
  },
  {
    label: "Ontem",
    items: [
      {
        id: "a4",
        userId: "camila",
        verb: "atribuiu",
        target: "Revisar responsividade do dashboard",
        rest: "a Júlia",
        time: "Ontem, 17:10",
      },
      {
        id: "a5",
        userId: "julia",
        verb: "concluiu",
        target: "Ajustar textos do onboarding",
        time: "27 nov, 15:20",
      },
    ],
  },
];
