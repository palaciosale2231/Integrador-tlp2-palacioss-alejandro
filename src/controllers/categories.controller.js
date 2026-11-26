// * ARCHIVO A COMPLETAR
// * Estructura de cada método ya resuelta: try-catch, lectura de datos, manejo de errores y respuesta final
import { matchedData } from "express-validator";
import Category from "../models/mongoose/category.model.js";
import Task from "../models/mongoose/task.model.js";
// ! No borrar este import: registra el modelo User de Mongoose (Task.owner lo referencia con ref "User"). Aunque este controller no lo use, sin él un populate de owner falla con MissingSchemaError.
import "../models/mongoose/user.model.js";

export const getAll = async (req, res) => {
  try {
    let categories = await Category.find();

    // TODO 1: consultar todas las categorías con populate de su virtual tasks (traer solo title y status). Guardar el resultado en categories.

    return res.status(200).json({
      message: "Categorías obtenidas correctamente",
      data: categories,
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Error interno del servidor", data: null });
  }
};

export const remove = async (req, res) => {
  try {
    const { id } = matchedData(req);
    let category = null;

    // TODO 2: eliminar la categoría por id y, en cascada, eliminar todas las tareas que la referencian. Guardar la categoría eliminada en category.
    await Category.updateMany({task:id},{pull:{Playlist:id}})
    if (!category) {
      return res
        .status(404)
        .json({ message: "Categoría no encontrada", data: null });
    }

    return res
      .status(200)
      .json({ message: "Categoría eliminada correctamente", data: null });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Error interno del servidor", data: null });
  }
};
