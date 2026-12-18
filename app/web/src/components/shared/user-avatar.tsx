import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

// Classes estáticas: o Tailwind precisa enxergar o nome completo para gerar o CSS.
const COLORS = [
  "bg-tf-avatar-1",
  "bg-tf-avatar-2",
  "bg-tf-avatar-3",
  "bg-tf-avatar-4",
  "bg-tf-avatar-5",
];

function hash(text: string) {
  let h = 0;
  for (const c of text) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

type UserAvatarProps = {
  id: string;
  name: string;
  size?: "sm" | "md";
  className?: string;
};

export function UserAvatar({
  id,
  name,
  size = "md",
  className,
}: UserAvatarProps) {
  return (
    <Avatar
      title={name}
      className={cn(
        "rounded-lg",
        size === "sm" ? "size-5 rounded-sm" : "size-7",
        className,
      )}
    >
      <AvatarFallback
        className={cn(
          "rounded-[inherit] font-semibold text-white",
          size === "sm" ? "text-[9px]" : "text-[11px]",
          COLORS[hash(id) % COLORS.length],
        )}
      >
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  );
}
