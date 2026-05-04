import { Router } from "express";
import pedidoController from "../controllers/pedidoController.js";

const router = Router();

router.post("/", pedidoController.criar);


router.get("/", pedidoController.selecionar);

router.put("/:id/status", pedidoController.atualizarStatus);

export default router;