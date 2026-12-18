import { STATUS_LABEL, type Status } from "@/lib/mock/tasks";
import { cn } from "@/lib/utils";

const STYLES: Record<Status, string> = {
  todo: "bg-muted text-muted-foreground",
  doing: "bg-accent text-accent-foreground",
  done: "bg-tf-success-soft text-tf-success",
};

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        `inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${className}`,
        STYLES[status],
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}
