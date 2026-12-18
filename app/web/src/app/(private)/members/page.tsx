"use client";

import { useState } from "react";
import { MoreHorizontal, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UserAvatar } from "@/components/shared/user-avatar";
import { InviteDialog } from "@/components/members/invite-dialog";
import {
  initialMembers,
  workspaceName,
  type Member,
  type MemberStatus,
  type Role,
} from "@/lib/mock/members";
import { cn } from "@/lib/utils";

const STATUS: Record<MemberStatus, { label: string; className: string }> = {
  ativo: { label: "Ativo", className: "bg-tf-success-soft text-tf-success" },
  pendente: { label: "Pendente", className: "bg-amber-100 text-amber-700" },
};

const ASSIGNABLE_ROLES: Role[] = ["Admin", "Member"];

export default function Members() {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [name, setName] = useState(workspaceName);
  const [savedName, setSavedName] = useState(workspaceName);
  const [inviting, setInviting] = useState(false);

  const changeRole = (id: string, role: Role) =>
    setMembers((all) => all.map((m) => (m.id === id ? { ...m, role } : m)));

  const remove = (id: string) =>
    setMembers((all) => all.filter((m) => m.id !== id));

  function invite(email: string, role: Role) {
    setMembers((all) => [
      ...all,
      { id: String(Date.now()), name: "", email, role, status: "pendente" },
    ]);
    setInviting(false);
  }

  const dirty = name.trim() !== savedName && name.trim().length > 0;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-4 p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Membros</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Gerencie quem tem acesso ao workspace {savedName}.
          </p>
        </div>
        <Button onClick={() => setInviting(true)} className={"px-2 py-4"}>
          <Plus />
          Convidar membro
        </Button>
      </div>

      <section className="bg-card rounded-xl border">
        <header className="border-b px-5 py-3.5">
          <h2 className="text-sm font-semibold">Workspace</h2>
        </header>
        <div className="space-y-4 p-5">
          <div className="grid gap-1.5">
            <Label htmlFor="workspace-name">Nome do workspace</Label>
            <Input
              id="workspace-name"
              className="py-4"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <Button
            variant="default"
            disabled={!dirty}
            className={"px-2 py-4"}
            onClick={() => setSavedName(name.trim())}
          >
            Salvar alterações
          </Button>
        </div>
      </section>

      <section className="bg-card overflow-x-auto rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="px-5">Membro</TableHead>
              <TableHead>Papel</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-12">
                <span className="sr-only">Ações</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((m) => {
              const display = m.name || m.email;
              const status = STATUS[m.status];
              return (
                <TableRow key={m.id}>
                  <TableCell className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <UserAvatar id={m.id} name={display} />
                      <div className="min-w-0">
                        <p className="truncate text-sm">{display}</p>
                        {m.name && (
                          <p className="text-muted-foreground truncate text-xs">
                            {m.email}
                          </p>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{m.role}</TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                        status.className,
                      )}
                    >
                      {status.label}
                    </span>
                  </TableCell>
                  <TableCell className="pr-4">
                    {m.role !== "Owner" && (
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={`Ações para ${display}`}
                            />
                          }
                        >
                          <MoreHorizontal />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {ASSIGNABLE_ROLES.filter((r) => r !== m.role).map(
                            (r) => (
                              <DropdownMenuItem
                                key={r}
                                onClick={() => changeRole(m.id, r)}
                              >
                                Tornar {r}
                              </DropdownMenuItem>
                            ),
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-tf-danger"
                            onClick={() => remove(m.id)}
                          >
                            {m.status === "pendente"
                              ? "Cancelar convite"
                              : "Remover do workspace"}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </section>

      <InviteDialog
        open={inviting}
        onClose={() => setInviting(false)}
        onInvite={invite}
      />
    </div>
  );
}
