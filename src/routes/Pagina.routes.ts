import { Router } from "express";
import { PaginaController } from "../controller/PaginaController";
import { apenasAdmin } from "../middleware/admin.js";
import { autenticar } from "../middleware/auth.js";

const paginaController = new PaginaController();

const router = Router();
router.get("/", paginaController.listar);
router.get("/:slug", paginaController.buscar);
router.post("/", autenticar, apenasAdmin, paginaController.criar);
export default router;
