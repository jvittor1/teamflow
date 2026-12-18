"use client";

import * as React from "react";
import { Check, ChevronDown, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CreateWorkspaceDialog } from "@/components/workspaces/create-workspace-dialog";

type Workspace = { id: string; name: string };

const initialWorkspaces: Workspace[] = [
  { id: "acme", name: "Acme Tecnologia" },
  { id: "globex", name: "Globex Corp" },
];

export function WorkspaceSwitcher() {
  const [workspaces, setWorkspaces] = React.useState(initialWorkspaces);
  const [activeId, setActiveId] = React.useState(initialWorkspaces[0].id);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const active = workspaces.find((w) => w.id === activeId) ?? workspaces[0];

  function handleCreate(name: string) {
    const created = { id: crypto.randomUUID(), name };
    setWorkspaces((prev) => [...prev, created]);
    setActiveId(created.id);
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

      <CreateWorkspaceDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onCreate={handleCreate}
      />
    </>
  );
}
