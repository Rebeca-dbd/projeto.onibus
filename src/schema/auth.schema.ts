import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("E-mail inválido"),
  senha: z.string({ error: "Informe a senha" }).min(1, "Informe a senha"),
});

export type LoginBody = z.infer<typeof loginSchema>;
