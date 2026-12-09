import { Request, Response } from "express";
import { ProfileService } from "../service/ProfileService";

const service = new ProfileService();
const uid = (req: Request) => req.userId as string;

export class ProfileController {
  async get(req: Request, res: Response) {
    try {
      const perfil = await service.get(uid(req));
      return res.status(200).json(perfil);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const perfil = await service.update(uid(req), req.body);
      return res.status(200).json(perfil);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }

  async listNotifications(req: Request, res: Response) {
    try {
      const notificacoes = await service.listNotifications(uid(req));
      return res.status(200).json(notificacoes);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }

  async markAsRead(req: Request, res: Response) {
    try {
      const resultado = await service.markAsRead(
        uid(req),
        Number(req.params.id),
      );
      return res.status(200).json(resultado);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }

  async enroll(req: Request, res: Response) {
    try {
      const resultado = await service.enroll(
        uid(req),
        Number(req.params.scheduleId),
      );
      return res.status(200).json(resultado);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }

  async unenroll(req: Request, res: Response) {
    try {
      const resultado = await service.unenroll(
        uid(req),
        Number(req.params.scheduleId),
      );
      return res.status(200).json(resultado);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }

  async logout(req: Request, res: Response) {
    try {
      return res.status(200).json({ message: "Sessão encerrada" });
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }

  async notifyRoute(req: Request, res: Response) {
    try {
      const resultado = await service.notifyRoute(req.body);
      return res.status(201).json(resultado);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }
}
