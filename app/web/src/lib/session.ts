import "server-only";

import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { userSchema, type User } from "@teamflow/contracts/user";

export type SessionUser = User;

export const getSession = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get("teamflow_token")?.value;
  if (!token) return null;

  const apiUrl = process.env.INTERNAL_API_URL;
  if (!apiUrl) {
    throw new Error("A URL interna da API não está configurada.");
  }

  let response: Response;
  try {
    response = await fetch(`${apiUrl.replace(/\/$/, "")}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw new Error("Não foi possível verificar a sessão.");
  }

  if (response.status === 401) return null;
  if (!response.ok) throw new Error("Não foi possível verificar a sessão.");

  const data: unknown = await response.json().catch(() => null);
  const parsed = userSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error("A API retornou uma resposta inválida.");
  }

  return parsed.data;
});

export async function verifySession(): Promise<SessionUser> {
  const user = await getSession();
  if (!user) redirect("/login");
  return user;
}
