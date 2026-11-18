import { Request, Response } from "express";
import { TaskService } from "../service/TaskService";

const taskService = new TaskService();

function lerId(req: Request) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    throw { status: 400, message: "Id inválido" };
  }
  return id;
}

export class TaskController {
  async list(req: Request, res: Response) {
    const tasks = await taskService.list(req.userId!);
    return res.status(200).json(tasks);
  }

  async findById(req: Request, res: Response) {
    const task = await taskService.findById(lerId(req), req.userId!);
    return res.status(200).json(task);
  }

  async create(req: Request, res: Response) {
    const task = await taskService.create(req.userId!, req.body);
    return res.status(201).json(task);
  }

  async update(req: Request, res: Response) {
    const task = await taskService.update(lerId(req), req.userId!, req.body);
    return res.status(200).json(task);
  }

  async delete(req: Request, res: Response) {
    await taskService.delete(lerId(req), req.userId!);
    return res.status(204).send();
  }
}
