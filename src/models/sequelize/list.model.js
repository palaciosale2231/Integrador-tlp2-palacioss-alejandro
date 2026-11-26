// * ARCHIVO A COMPLETAR
import { DataTypes } from "sequelize";
import { sequelize } from "../../config/sequelize.js";
import { UserModel } from "./user.model.js";

export const ListModel = sequelize.define(
  "List",
  {
    // * id, name y description: ya implementados
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    // TODO 1: `owner_id`: tipo `INTEGER`, obligatorio (`allowNull`) y clave foránea (`references`) hacia el `id` del usuario (`UserModel`) dueño de la lista.

    owner_id:{
      type: DataTypes.INTEGER,
      allowNull:false,
      references:{
        model: UserModel,
        key: "id",
      }
    },

  },
  {
    // TODO 2: En las opciones de `ListModel`, activar el borrado lógico (`paranoid`): al eliminar una lista no se borra la fila, solo se completa la columna `deletedAt`.

    paranoid: true,
    deletedAt: true
  },
);

// TODO 3: Relacionar `UserModel` y `ListModel` (1:N, en ambos sentidos): un usuario tiene muchas listas y cada lista pertenece a un usuario. Alias: `lists` (desde `UserModel`) y `owner` (desde `ListModel`). La relación debe usar el campo `owner_id` de `ListModel` para unirlos.
UserModel.hasMany(ListModel,{ foreignKey:"owner_id",as: "list"});

ListModel.belongsTo(UserModel, { foreignKey: "owner_id", as: "owner" });
