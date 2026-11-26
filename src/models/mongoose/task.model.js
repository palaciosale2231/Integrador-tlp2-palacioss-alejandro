// * ARCHIVO A COMPLETAR
import { Schema, model } from "mongoose";

const taskSchema = new Schema(
  {
    // * title, description, status y dueDate: ya implementados
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    status: {
      type: String,
      enum: ["pending", "in_progress", "done"],
      default: "pending",
    },
    dueDate: { type: Date },

    // TODO 1: reminder: documento embebido 1:1 (sin `_id`). El campo reminder es un objeto que contiene dos campos propios: date (Date) y type (String).

    // TODO 2: category (ObjectId, obligatorio (`required`), referencia (`ref`) al modelo Category).

    // TODO 3: owner (ObjectId, obligatorio (`required`), referencia (`ref`) al modelo User).
  },
  { timestamps: true, versionKey: false },
);

const Task = model("Task", taskSchema);

export default Task;
