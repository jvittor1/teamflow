"use client";

import { useState } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Role } from "@/lib/mock/members";

const emailSchema = z.email("E-mail inválido");

type InviteDialogProps = {
  open: boolean;
  onClose: () => void;
  onInvite: (email: string, role: Role) => void;
};

function InviteForm({
  onCancel,
  onInvite,
}: {
  onCancel: () => void;
  onInvite: (email: string, role: Role) => void;
}) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Member");
  const [touched, setTouched] = useState(false);

  const result = emailSchema.safeParse(email);
  const error =
    touched && !result.success ? result.error.issues[0].message : null;

  function submit() {
    setTouched(true);
    if (result.success) onInvite(result.data, role);
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <div className="grid gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="invite-email">E-mail</Label>
          <Input
            id="invite-email"
            type="email"
            className="py-4"
            placeholder="nome@empresa.com.br"
            value={email}
            aria-invalid={!!error}
            aria-describedby={error ? "invite-email-error" : undefined}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
          />
          {error && (
            <p id="invite-email-error" className="text-tf-danger text-xs">
              {error}
            </p>
          )}
        </div>
        <div className="grid gap-1.5">
          <Label>Papel</Label>
          <Select value={role} onValueChange={(v) => v && setRole(v as Role)}>
            <SelectTrigger className="w-full py-4">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Admin">Admin</SelectItem>
              <SelectItem value="Member">Member</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <DialogFooter className="mt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="px-2 py-4"
        >
          Cancelar
        </Button>
        <Button type="submit" className="px-3 py-4" disabled={!result.success}>
          Enviar convite
        </Button>
      </DialogFooter>
    </form>
  );
}

export function InviteDialog({ open, onClose, onInvite }: InviteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Convidar membro</DialogTitle>
          <DialogDescription>
            A pessoa recebe um convite por e-mail para entrar no workspace.
          </DialogDescription>
        </DialogHeader>
        {/* O formulário só existe com o dialog aberto, então reinicia a cada abertura. */}
        <InviteForm onCancel={onClose} onInvite={onInvite} />
      </DialogContent>
    </Dialog>
  );
}
