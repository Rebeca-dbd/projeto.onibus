import { Request, Response } from "express";
import { ScheduleService } from "../service/ScheduleService";

const service = new ScheduleService();

export class ScheduleController {
  async list(req: Request, res: Response) {
    try {
      const resultado = await service.list(req.query.dia as string);
      return res.status(200).json(resultado);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const resultado = await service.create(req.body);
      return res.status(201).json(resultado);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }

  async createRoute(req: Request, res: Response) {
    try {
      const resultado = await service.createRoute(req.body);
      return res.status(201).json(resultado);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }

  async createBus(req: Request, res: Response) {
    try {
      const resultado = await service.createBus(req.body);
      return res.status(201).json(resultado);
    } catch (erro: any) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
  }
}
