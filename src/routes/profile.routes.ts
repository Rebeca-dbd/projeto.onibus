import { Router } from "express";
import { ProfileController } from "../controller/ProfileController";
import { autenticar } from "../middleware/auth";
import { apenasAdmin } from "../middleware/admin";

const router = Router();

const profileController = new ProfileController();

router.get("/profile", autenticar, profileController.get);
router.patch("/profile", autenticar, profileController.update);
router.get(
  "/profile/notifications",
  autenticar,
  profileController.listNotifications,
);
router.patch(
  "/profile/notifications/:id/read",
  autenticar,
  profileController.markAsRead,
);
router.post(
  "/profile/schedules/:scheduleId",
  autenticar,
  profileController.enroll,
);
router.delete(
  "/profile/schedules/:scheduleId",
  autenticar,
  profileController.unenroll,
);
router.post("/profile/logout", autenticar, profileController.logout);
router.post(
  "/notifications",
  autenticar,
  apenasAdmin,
  profileController.notifyRoute,
);

export default router;
