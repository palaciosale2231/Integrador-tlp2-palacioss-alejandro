// * ARCHIVO A COMPLETAR
// * Imports ya resueltos
import { param } from "express-validator";

export const categoryIdValidation = [
  // TODO 1: param("id"): ID de MongoDB válido (`isMongoId`).
  param("id")
  .isMongoId()
  .withMessage("El id no es valido")


];
