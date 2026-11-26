// * ARCHIVO A COMPLETAR
import { DataTypes } from "sequelize";
import { sequelize } from "../../config/sequelize.js";

export const TaskModel = sequelize.define(
  "Task",
  {
    // * id, title, description, status y dueDate: ya implementados
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING(150), allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    status: {
      type: DataTypes.ENUM("pending", "in_progress", "done"),
      allowNull: false,
      defaultValue: "pending",
    },
    dueDate: { type: DataTypes.DATE, allowNull: true },
  },
  // TODO 1: En las opciones de `TaskModel`, activar el borrado lógico (`paranoid`): al eliminar una tarea no se borra la fila, solo se completa la columna `deletedAt`.
  {paranoid: true}
);
