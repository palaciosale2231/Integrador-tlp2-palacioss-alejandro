// * ARCHIVO A COMPLETAR
// * Imports ya resueltos
import { body } from "express-validator";
import { UserModel } from "../../models/sequelize/user.model.js";

export const registerValidation = [
  // TODO 1: body("username"): de 3 a 20 caracteres (`isLength`) y único (`custom` con una consulta a la base, con `paranoid: false` para incluir a los usuarios eliminados lógicamente).

  // TODO 2: body("email"): email válido (`isEmail`) y único (`custom` con una consulta a la base, también con `paranoid: false`).

  // TODO 3: body("password"): con un mínimo de 8 caracteres (`isLength`).
];

export const loginValidation = [
  // TODO 4: body("email"): email válido (`isEmail`); body("password"): obligatoria (`notEmpty`).
];
