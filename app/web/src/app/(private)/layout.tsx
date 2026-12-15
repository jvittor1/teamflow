import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PrivateHeader } from "./private-header";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="bg-tf-app w-full">
        <PrivateHeader />
        {children}
      </main>
    </SidebarProvider>
  );
}
