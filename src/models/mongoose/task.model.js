// * ARCHIVO A COMPLETAR
import { Schema, model } from "mongoose";
import { DataTypes } from "sequelize";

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

    reminder:{
      type: new Schema(
        {
          date: DataTypes.DATE,
          type: String
        },
        

      )
    },

    // TODO 2: category (ObjectId, obligatorio (`required`), referencia (`ref`) al modelo Category).
    category:{
      require:true,
      type: Schema.Types.ObjectId,
      ref:"Category",
    },

    // TODO 3: owner (ObjectId, obligatorio (`required`), referencia (`ref`) al modelo User).
    owner:{
      require:true,
      type: Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true, versionKey: false },
);

const Task = model("Task", taskSchema);

export default Task;
