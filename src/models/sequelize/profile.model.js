// * ARCHIVO A COMPLETAR
import { DataTypes } from "sequelize";
import { sequelize } from "../../config/sequelize.js";
import { UserModel } from "./user.model.js";

export const ProfileModel = sequelize.define("Profile", {
  // TODO 1: `user_id`: tipo `INTEGER`, obligatorio (`allowNull`), único (`unique`) y clave foránea (`references`) hacia el `id` del usuario (`UserModel`) dueño del perfil.

  user_id:{

    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
    references:{
    model: UserModel,
    key: "id"
    }
  },


  // * bio y avatar: ya implementados
  bio: { type: DataTypes.STRING(255), allowNull: true },
  avatar: { type: DataTypes.STRING(255), allowNull: true },
});

// TODO 2: Relacionar `UserModel` y `ProfileModel` (1:1, en ambos sentidos): un usuario tiene un único perfil y cada perfil pertenece a un usuario. Alias: `profile` (desde `UserModel`) y `user` (desde `ProfileModel`). La relación debe usar el campo `user_id` de `ProfileModel` para unirlos.

UserModel.hasOne(ProfileModel,{ foreignKey: "user_id", as: "profile"});
ProfileModel.belongsTo(UserModel,{ foreignKey: "user_id", as:"user"})

