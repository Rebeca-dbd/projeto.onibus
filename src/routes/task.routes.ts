import { Router } from "express";
import { TaskController } from "../controller/TaskController";
import { autenticar } from "../middleware/auth";

const router = Router();
const controller = new TaskController();

router.use(autenticar);

router.get("/", controller.list);
router.get("/:id", controller.findById);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);

export default router;
