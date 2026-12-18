import { cn } from "@/lib/utils";

export type Priority = "alta" | "media" | "baixa";

const STYLES: Record<Priority, { label: string; className: string }> = {
  alta: { label: "Alta", className: "bg-tf-danger-soft text-tf-danger" },
  media: { label: "Média", className: "bg-tf-warning-soft text-tf-warning" },
  baixa: { label: "Baixa", className: "bg-muted text-muted-foreground" },
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { label, className } = STYLES[priority];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        className,
      )}
    >
      {label}
    </span>
  );
}
