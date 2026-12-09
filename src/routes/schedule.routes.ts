import { Router } from "express";
import { ScheduleController } from "../controller/ScheduleController";
import { autenticar } from "../middleware/auth";
import { apenasAdmin } from "../middleware/admin";

const router = Router();

const scheduleController = new ScheduleController();

router.get("/schedules", autenticar, scheduleController.list);
router.post("/schedules", autenticar, apenasAdmin, scheduleController.create);
router.post("/routes", autenticar, apenasAdmin, scheduleController.createRoute);
router.post("/buses", autenticar, apenasAdmin, scheduleController.createBus);

export default router;
