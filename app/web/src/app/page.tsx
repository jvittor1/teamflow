import { Suspense } from "react";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";

async function InitialRedirect(): Promise<React.ReactNode> {
  if (await getSession()) redirect("/overview");
  redirect("/login");
}

export default function InitialPage() {
  return (
    <Suspense fallback={null}>
      <InitialRedirect />
    </Suspense>
  );
}
