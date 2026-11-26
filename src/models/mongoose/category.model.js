// * ARCHIVO A COMPLETAR
import { Schema, model } from "mongoose";

const categorySchema = new Schema(
  {
    // * name y color: ya implementados
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
    color: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
    versionKey: false,
    // TODO 1: configurar toJSON y toObject para que incluyan los virtuals (`virtuals`).
    toJSON: {
      virtuals: true,
    },
    toObject: { virtuals: true },
  },
);

// TODO 2: definir el virtual populate "tasks": tareas cuyo campo category referencia a esta categoría (`ref`, `localField`, `foreignField`).
 categorySchema.virtual(
    "task",
  {
    ref: "Task",
    localField: "_id",
    foreignField: "categories",
  },

 )

const Category = model("Category", categorySchema);

export default Category;
