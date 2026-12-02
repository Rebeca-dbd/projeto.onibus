import { Router } from "express";
import { ProfileController as C } from "../controller/ProfileController";
import { autenticar } from "../middleware/auth";
import { apenasAdmin } from "../middleware/admin";

const router = Router();

router.get("/profile", autenticar, C.get);
router.patch("/profile", autenticar, C.update);
router.get("/profile/notifications", autenticar, C.listNotifications);
router.patch("/profile/notifications/:id/read", autenticar, C.markAsRead);
router.post("/profile/schedules/:scheduleId", autenticar, C.enroll);
router.delete("/profile/schedules/:scheduleId", autenticar, C.unenroll);
router.post("/profile/logout", autenticar, C.logout);
router.post("/notifications", autenticar, apenasAdmin, C.notifyRoute);

export default router;
