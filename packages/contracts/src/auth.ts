import { z } from "zod";

export const loginRequestSchema = z.object({
  email: z.email("Informe um email válido."),
  password: z.string().min(1, "Informe a senha."),
});

export type LoginRequest = z.infer<typeof loginRequestSchema>;

export const loginResponseSchema = z.object({
  token: z.string().min(1),
  user: z.object({
    id: z.uuid(),
    name: z.string(),
    email: z.email(),
    createdAt: z.string(),
    updatedAt: z.string(),
  }),
});

export type LoginResponse = z.infer<typeof loginResponseSchema>;
