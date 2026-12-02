import { Request, Response } from "express";
import { ProfileService } from "../service/ProfileService";

const service = new ProfileService();
const uid = (req: Request) => req.userId as string;

const handle =
  (fn: (req: Request) => Promise<any>, ok = 200) =>
  async (req: Request, res: Response) => {
    try {
      res.status(ok).json(await fn(req));
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || "Erro interno" });
    }
  };

export const ProfileController = {
  get: handle(async (req) => service.get(uid(req))),
  update: handle(async (req) => service.update(uid(req), req.body)),
  listNotifications: handle(async (req) => service.listNotifications(uid(req))),
  markAsRead: handle(async (req) => service.markAsRead(uid(req), Number(req.params.id))),
  enroll: handle(async (req) => service.enroll(uid(req), Number(req.params.scheduleId)), 201),
  unenroll: handle(async (req) => service.unenroll(uid(req), Number(req.params.scheduleId))),
  logout: handle(async () => ({ message: "Sessão encerrada" })),
  notifyRoute: handle(async (req) => service.notifyRoute(req.body), 201),
};
