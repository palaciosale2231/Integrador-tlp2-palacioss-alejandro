// ! ARCHIVO BASE: no modificar
import { Router } from "express";
import { getAll, remove } from "../controllers/categories.controller.js";
import { categoryIdValidation } from "../middlewares/validations/category.validation.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { validator } from "../middlewares/validator.middleware.js";

const router = Router();

router.get("/", authMiddleware, getAll);
router.delete("/:id", authMiddleware, categoryIdValidation, validator, remove);

export default router;
