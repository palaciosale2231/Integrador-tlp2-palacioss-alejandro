// * ARCHIVO A COMPLETAR
import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    // * username y email: ya implementados
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, lowercase: true },

    // TODO 1: agregar el campo deletedAt para la eliminación lógica (tipo Date, valor por defecto null con `default`).
  },
  {
    timestamps: true,
    versionKey: false,
    // TODO 2: configurar toJSON y toObject para que incluyan los virtuals (`virtuals`).
  },
);

// TODO 3: definir el virtual populate "lists": listas cuyo campo owner referencia a este usuario (`ref`, `localField`, `foreignField`).

const User = model("User", userSchema);

export default User;
