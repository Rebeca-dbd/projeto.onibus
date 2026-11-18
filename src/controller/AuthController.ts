import { Request, Response } from "express";
import { loginSchema } from "../schema/auth.schema";
import { AuthService } from "../service/AuthService";

const authService = new AuthService();

export class AuthController {
  async login(req: Request, res: Response) {
    // Valida o body (ZodError vira 400 no handler de erros do app.ts)
    const { email, senha } = loginSchema.parse(req.body ?? {});

    const resultado = await authService.login(email, senha);

    return res.status(200).json(resultado);
  }
}
