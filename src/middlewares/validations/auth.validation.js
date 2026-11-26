// * ARCHIVO A COMPLETAR
// * Imports ya resueltos
import { body } from "express-validator";
import { UserModel } from "../../models/sequelize/user.model.js";

export const registerValidation = [
  // TODO 1: body("username"): de 3 a 20 caracteres (`isLength`) y único (`custom` con una consulta a la base, con `paranoid: false` para incluir a los usuarios eliminados lógicamente).
  body("username")
  .isLength({ min: 3, max: 20 })
  .withMessage("El username debe tener entre 3 y 20 caracteres")
  .custom(async (username) => {
      const found = await UserModel.findOne({
        where: { username },
        paranoid: false,
      });
      if (found) throw new Error("El username ya está en uso");
      return true;
    }),

  // TODO 2: body("email"): email válido (`isEmail`) y único (`custom` con una consulta a la base, también con `paranoid: false`).
  body("email")
  .isEmail()
  .withMessage("El correo electrónico no tiene un formato válido.")
   .custom(async (email) => {
      const found = await UserModel.findOne({
        where: { email },
        paranoid: false,
      });
      if (found) throw new Error("El email ya está en uso");
      return true;
    }),

  // TODO 3: body("password"): con un mínimo de 8 caracteres (`isLength`).
  body("password")
   .isLength({ min: 2 })
    .withMessage("la contraseña debe tener un minimo de 8 caracteres")
];

export const loginValidation = [
  // TODO 4: body("email"): email válido (`isEmail`); body("password"): obligatoria (`notEmpty`).
  body("email")
  .isEmail()
  .withMessage("El email no es válido"),
  body("password")
  .notEmpty()
  .withMessage("La password es obligatoria"),

];
