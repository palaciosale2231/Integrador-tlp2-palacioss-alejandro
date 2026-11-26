// * ARCHIVO A COMPLETAR
import { Schema, model } from "mongoose";
import { ListModel } from "../sequelize/list.model";

const userSchema = new Schema(
  {
    // * username y email: ya implementados
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, lowercase: true },

    // TODO 1: agregar el campo deletedAt para la eliminación lógica (tipo Date, valor por defecto null con `default`).
    deleteAt:{
      type: Date,
      default: null,
    }
  },
  {
    timestamps: true,
    versionKey: false,
    // TODO 2: configurar toJSON y toObject para que incluyan los virtuals (`virtuals`).
    toJSON:{
      virtuals: true,
    },
    toObject: {virtuals: true},
  },
);

// TODO 3: definir el virtual populate "lists": listas cuyo campo owner referencia a este usuario (`ref`, `localField`, `foreignField`).

userSchema.virtual(
  "lists",
  {
    ref: ListModel,
    localfield:"id",
    foreignField:"owner"
  }

)

const User = model("User", userSchema);

export default User;
