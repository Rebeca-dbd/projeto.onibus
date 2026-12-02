import { Request, Response } from "express";
import { ScheduleService } from "../service/ScheduleService";

const service = new ScheduleService();

const handle =
  (fn: (req: Request) => Promise<any>, ok = 200) =>
  async (req: Request, res: Response) => {
    try {
      res.status(ok).json(await fn(req));
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || "Erro interno" });
    }
  };

export const ScheduleController = {
  list: handle(async (req) => service.list(req.query.dia as string)),
  create: handle(async (req) => service.create(req.body), 201),
  createRoute: handle(async (req) => service.createRoute(req.body), 201),
  createBus: handle(async (req) => service.createBus(req.body), 201),
};
