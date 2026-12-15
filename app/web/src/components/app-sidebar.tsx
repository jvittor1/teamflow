"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  CheckSquare,
  ChevronDown,
  Hash,
  Home,
  LogOut,
  Plus,
  Users,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Logo } from "./logo";
import { Button } from "./ui/button";

const mainNav = [
  { title: "Overview", href: "/overview", icon: Home },
  { title: "Tarefas", href: "/tasks", icon: CheckSquare },
  { title: "Atividades", href: "/activity", icon: Activity, badge: 2 },
];

const channels = [
  { name: "geral", badge: undefined },
  { name: "desenvolvimento", badge: 3 },
  { name: "produto", badge: undefined },
  { name: "design", badge: undefined },
  { name: "suporte", badge: undefined },
];

export function AppSidebar() {
  return (
    <React.Suspense fallback={null}>
      <AppSidebarContent />
    </React.Suspense>
  );
}

function AppSidebarContent() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="gap-4 p-4">
        <Logo size="sm" />

        {/* Seletor de workspace */}
        <Button
          variant={"outline"}
          type="button"
          className="border-sidebar-border bg-background hover:bg-sidebar-accent flex h-10 w-full items-center justify-between rounded-lg border px-3 text-sm font-medium"
        >
          Acme Tecnologia
          <ChevronDown className="size-4" />
        </Button>
      </SidebarHeader>

      <SidebarContent>
        {/* Navegação principal */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    size="lg"
                    isActive={pathname === item.href}
                    render={<Link href={item.href} />}
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                  {item.badge && (
                    <SidebarMenuBadge className="bg-tf-brand text-tf-brand-on peer-hover/menu-button:text-tf-brand-on peer-data-active/menu-button:text-tf-brand-on top-1/2! right-3 size-5 -translate-y-1/2 rounded-full">
                      {item.badge}
                    </SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Canais */}
        <SidebarGroup>
          <SidebarGroupLabel>Canais</SidebarGroupLabel>
          <SidebarGroupAction title="Novo canal">
            <Plus />
            <span className="sr-only">Novo canal</span>
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {channels.map((channel) => {
                const href = `/channels/${channel.name}`;
                return (
                  <SidebarMenuItem key={channel.name}>
                    <SidebarMenuButton
                      size="lg"
                      isActive={pathname === href}
                      render={<Link href={href} />}
                    >
                      <Hash />
                      <span>{channel.name}</span>
                    </SidebarMenuButton>
                    {channel.badge && (
                      <SidebarMenuBadge className="bg-tf-brand text-tf-brand-on peer-hover/menu-button:text-tf-brand-on peer-data-active/menu-button:text-tf-brand-on top-1/2! right-3 size-5 -translate-y-1/2 rounded-full">
                        {channel.badge}
                      </SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Membros */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  size="lg"
                  isActive={pathname === "/members"}
                  render={<Link href="/members" />}
                >
                  <Users />
                  <span>Membros</span>
                </SidebarMenuButton>
                <SidebarMenuBadge className="top-3 right-3">
                  12
                </SidebarMenuBadge>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-sidebar-border border-t p-4">
        <div className="flex items-center gap-3">
          <div className="bg-tf-brand text-tf-brand-on flex size-9 shrink-0 items-center justify-center rounded-lg text-xs font-semibold">
            CD
          </div>
          <div className="flex min-w-0 flex-1 flex-col leading-tight">
            <span className="truncate text-sm font-medium">Camila Duarte</span>
            <span className="text-muted-foreground text-xs">Owner</span>
          </div>
          <Button
            type="button"
            variant={"outline"}
            className={"rounded-sm border-none"}
            aria-label="Sair"
          >
            <LogOut className="size-4" />
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
