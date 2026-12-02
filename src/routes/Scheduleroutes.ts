import { Router, Request, Response, NextFunction } from "express";
import { ScheduleController } from "../controller/ScheduleController";
import { autenticar } from "../middleware/auth";
import {apenasAdmin} from "../middleware/admin";


const router = Router();

router.get("/schedules", autenticar, ScheduleController.list);
router.post("/schedules", autenticar, apenasAdmin, ScheduleController.create);
router.post("/routes", autenticar, apenasAdmin, ScheduleController.createRoute);
router.post("/buses", autenticar, apenasAdmin, ScheduleController.createBus);

export default router;
