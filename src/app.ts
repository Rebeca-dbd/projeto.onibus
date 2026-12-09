import express, { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import authRoutes from "./routes/auth.routes";
import taskRoutes from "./routes/task.routes";
import profileRoutes from "./routes/profile.routes";


const app = express();

app.use(express.json());

app.use(authRoutes);
app.use("/tasks", taskRoutes);
app.use(profileRoutes);

app.use((erro: any, req: Request, res: Response, next: NextFunction) => {
  if (erro instanceof ZodError) {
    return res.status(400).json({
      erro: "Dados inválidos",
      detalhes: erro.issues.map((i) => ({
        campo: i.path.join("."),
        mensagem: i.message,
      })),
    });
  }

  if (erro?.status) {
    return res.status(erro.status).json({ erro: erro.message });
  }

  console.error(erro);
  return res.status(500).json({ erro: "Erro interno do servidor" });
});

export default app;

import scheduleRoutes from "./routes/schedule.routes";
app.use(scheduleRoutes);
