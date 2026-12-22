import { Suspense } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PrivateHeader } from "../../components/private-header";
import { verifySession } from "@/lib/session";

async function AuthenticatedShell({
  children,
}: {
  children: React.ReactNode;
}) {
  await verifySession();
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

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AuthenticatedShell>{children}</AuthenticatedShell>
    </Suspense>
  );
}
