import { cn } from "@/lib/utils";

export type Priority = "alta" | "media" | "baixa";

export const PRIORITY_LABEL: Record<Priority, string> = {
  alta: "Alta",
  media: "Média",
  baixa: "Baixa",
};

const STYLES: Record<Priority, { className: string }> = {
  alta: { className: "bg-tf-danger-soft text-tf-danger" },
  media: { className: "bg-tf-warning-soft text-tf-warning" },
  baixa: { className: "bg-muted text-muted-foreground" },
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { className } = STYLES[priority];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        className,
      )}
    >
      {PRIORITY_LABEL[priority]}
    </span>
  );
}
