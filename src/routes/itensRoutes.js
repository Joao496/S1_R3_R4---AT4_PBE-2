import { Router } from "express";
import itensController from "../controllers/itensController.js";

const router = Router();

router.post("/", itensController.adicionar);
router.put("/:id", itensController.editar);
router.delete("/:id", itensController.deletar);

export default router;