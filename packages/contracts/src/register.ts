import { z } from "zod";

export const registerRequestSchema = z.object({
  name: z.string().min(1, "Informe o nome"),
  email: z.email("Informe um email válido."),
  password: z.string().min(4, "Informe a senha."),
});

export type RegisterRequest = z.infer<typeof registerRequestSchema>;

export const registerResponseSchema = z.object({
  token: z.string().min(1),
  user: z.object({
    id: z.uuid(),
    name: z.string(),
    email: z.email(),
    createdAt: z.string(),
    updatedAt: z.string(),
  }),
});

export type registerResponse = z.infer<typeof registerResponseSchema>;
