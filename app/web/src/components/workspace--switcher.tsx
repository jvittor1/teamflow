"use client";

import * as React from "react";
import { Check, ChevronDown, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Workspace = { id: string; name: string };

const initialWorkspaces: Workspace[] = [
  { id: "acme", name: "Acme Tecnologia" },
  { id: "globex", name: "Globex Corp" },
];

export function WorkspaceSwitcher() {
  const [workspaces, setWorkspaces] = React.useState(initialWorkspaces);
  const [activeId, setActiveId] = React.useState(initialWorkspaces[0].id);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [name, setName] = React.useState("");

  const active = workspaces.find((w) => w.id === activeId) ?? workspaces[0];

  function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    const created = { id: crypto.randomUUID(), name: trimmed };
    setWorkspaces((prev) => [...prev, created]);
    setActiveId(created.id);
    setName("");
    setDialogOpen(false);
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              type="button"
              className="bg-background h-10 w-full justify-between rounded-lg px-3 text-sm font-medium"
            />
          }
        >
          <span className="truncate">{active.name}</span>
          <ChevronDown className="size-4 shrink-0" />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="start" className="w-(--anchor-width)">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Seus workspaces</DropdownMenuLabel>
            {workspaces.map((workspace) => (
              <DropdownMenuItem
                key={workspace.id}
                onClick={() => setActiveId(workspace.id)}
              >
                <span className="truncate">{workspace.name}</span>
                {workspace.id === activeId && (
                  <Check className="ml-auto size-4" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuItem onClick={() => setDialogOpen(true)}>
            <Plus />
            Criar workspace
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Fora do dropdown, controlado por estado */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <form onSubmit={handleCreate} className="grid gap-4">
            <DialogHeader>
              <DialogTitle>Criar workspace</DialogTitle>
              <DialogDescription>
                Dê um nome para o seu novo workspace.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-2">
              <Label htmlFor="workspace-name">Nome</Label>
              <Input
                id="workspace-name"
                placeholder="Ex: Minha Empresa"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={!name.trim()}>
                Criar
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
