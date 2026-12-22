"use client";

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
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, User, Users } from "lucide-react";
import { CurrentPageTitle } from "./current-page-title";
import { ThemeToggle } from "./theme-toggle";
import Link from "next/link";
import { logoutAction } from "../app/actions/auth";

export function PrivateHeader() {
  async function handleLogout() {
    await logoutAction();
  }

  return (
    <header className="bg-tf-surface border-tf-line flex w-full items-center justify-between border-b py-3 pr-5 pl-8">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="rounded-sm" />
        <CurrentPageTitle />
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                size="lg"
                className="rounded-sm border-none"
                variant="secondary"
              >
                <Bell />
              </Button>
            }
          />
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-tf-fg font-bold">
                Notificações
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Teste</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                className="bg-tf-brand text-tf-brand-on rounded-md border-none"
                variant="default"
              >
                <User />
              </Button>
            }
          />
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Link href={"/members"} className="flex items-center gap-2">
                  <Users /> Membros e workspace
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>Sair</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
