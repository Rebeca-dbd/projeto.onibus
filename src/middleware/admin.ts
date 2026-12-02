import { Request, Response, NextFunction } from "express";

export function apenasAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.userRole !== "ADMIN") {
    res.status(403).json({ erro: "Acesso negado" });
    return;
  }
  next();
}
