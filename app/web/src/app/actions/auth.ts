"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  loginRequestSchema,
  loginResponseSchema,
} from "@teamflow/contracts/auth";
import {
  registerRequestSchema,
  registerResponseSchema,
} from "@teamflow/contracts/register";

const COOKIE_NAME = "teamflow_token";
const GENERIC_ERROR = "Não foi possível entrar.";
const TOKEN_MAX_AGE_SECONDS = 60 * 60;

export type AuthResult = { error: string };

// O Nest pode devolver a mensagem como texto ou como lista (class-validator).
function messageFrom(data: unknown): string {
  if (typeof data === "object" && data !== null && "message" in data) {
    const { message } = data;
    if (typeof message === "string") return message;
    if (Array.isArray(message)) return message.join(", ");
  }
  return GENERIC_ERROR;
}

export async function loginAction(input: unknown): Promise<AuthResult> {
  const parsed = loginRequestSchema.safeParse(input);
  if (!parsed.success) return { error: "Informe email e senha." };

  const apiUrl = process.env.INTERNAL_API_URL;
  if (!apiUrl) return { error: "A URL interna da API não está configurada." };

  let response: Response;
  try {
    response = await fetch(`${apiUrl.replace(/\/$/, "")}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000), // não deixa o botão carregando para sempre
    });
  } catch {
    return { error: "Não foi possível conectar ao servidor. Tente novamente." };
  }

  const data: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    return {
      error:
        response.status < 500
          ? messageFrom(data)
          : "Erro no servidor. Tente novamente.",
    };
  }

  const body = loginResponseSchema.safeParse(data);
  if (!body.success) return { error: "A API retornou uma resposta inválida." };

  (await cookies()).set(COOKIE_NAME, body.data.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TOKEN_MAX_AGE_SECONDS,
  });

  redirect("/overview");
}

export async function registerAction(input: unknown): Promise<AuthResult> {
  const parsed = registerRequestSchema.safeParse(input);
  if (!parsed.success) return { error: "Informe os dados corretamente." };

  const apiUrl = process.env.INTERNAL_API_URL;
  if (!apiUrl) return { error: "A URL interna da API não está configurada." };

  let response: Response;
  try {
    response = await fetch(`${apiUrl.replace(/\/$/, "")}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return { error: "Não foi possível conectar ao servidor. Tente novamente." };
  }

  const data: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    return {
      error:
        response.status < 500
          ? messageFrom(data)
          : "Erro no servidor. Tente novamente.",
    };
  }

  const body = registerResponseSchema.safeParse(data);
  if (!body.success) return { error: "A API retornou uma resposta inválida." };

  (await cookies()).set(COOKIE_NAME, body.data.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TOKEN_MAX_AGE_SECONDS,
  });

  redirect("/overview");
}

export async function logoutAction() {
  (await cookies()).delete(COOKIE_NAME);
  redirect("/login");
}
