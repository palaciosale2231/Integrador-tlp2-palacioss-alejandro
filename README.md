# Recuperatorio Extraordinario TLP II – API de gestión de tareas (MySQL + MongoDB)

API REST con **Express**, **Sequelize (MySQL)**, **Mongoose (MongoDB)** y **express-validator** (ESModules).

El proyecto usa **las dos bases de datos en paralelo, sin relación de datos entre ellas**:

- **MySQL (Sequelize):** usuarios con perfil, autenticación (bcrypt, JWT en cookie `httpOnly`) y el modelo de listas, tareas y etiquetas con sus relaciones.
- **MongoDB (Mongoose):** categorías y tareas con documentos embebidos, referencias y eliminación en cascada.

Los endpoints de **auth** trabajan con MySQL y los de **categories** con MongoDB.

## Instalación y configuración

1. Instalar dependencias:

   ```bash
   npm install
   ```

2. Tener **MySQL** y **MongoDB** corriendo en local, y crear la base de MySQL (`DB_NAME`):

   ```sql
   CREATE DATABASE integrador_tareas;
   ```

   La base de MongoDB se crea sola al insertar el primer documento.

3. Crear el archivo `.env` a partir de `.env.example` y completar los valores:

   ```bash
   cp .env.example .env
   ```

   Contenido de `.env.example`:

   ```
   PORT=3000
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=integrador_tareas
   DB_USER=root
   DB_PASSWORD=
   JWT_SECRET=secreto
   MONGODB_URI=mongodb://127.0.0.1:27017/integrador_tareas
   ```

   | Variable      | Descripción                           |
   | ------------- | ------------------------------------- |
   | `PORT`        | Puerto del servidor (ej.: `3000`)     |
   | `DB_HOST`     | Host de MySQL                         |
   | `DB_PORT`     | Puerto de MySQL (ej.: `3306`)         |
   | `DB_NAME`     | Nombre de la base de MySQL            |
   | `DB_USER`     | Usuario de MySQL                      |
   | `DB_PASSWORD` | Contraseña de MySQL                   |
   | `JWT_SECRET`  | Clave con la que se firman los tokens |
   | `MONGODB_URI` | Cadena de conexión de MongoDB         |

4. Levantar el servidor en modo desarrollo:

   ```bash
   npm run dev
   ```

   Para producción: `npm start`. Al arrancar, `sync` crea las tablas de MySQL.

## Formato de respuestas

Todas las respuestas son JSON con la forma `{ message, data }` (salvo el logout, que responde `204` sin cuerpo).

| Código | Significado                                   |
| ------ | --------------------------------------------- |
| 200    | Consulta, actualización o eliminación exitosa |
| 201    | Recurso creado                                |
| 204    | Sesión cerrada (sin cuerpo)                   |
| 400    | Error de validación                           |
| 401    | Sin sesión iniciada o credenciales inválidas  |
| 404    | Recurso inexistente                           |
| 500    | Error inesperado                              |

## Endpoints

### Auth – `/api/auth` (MySQL)

| Método | Ruta        | Acceso          |
| ------ | ----------- | --------------- |
| POST   | `/register` | público         |
| POST   | `/login`    | público         |
| POST   | `/logout`   | sesión iniciada |

### Categories – `/api/categories` (MongoDB)

| Método | Ruta   | Acceso          | Descripción                                                      |
| ------ | ------ | --------------- | ---------------------------------------------------------------- |
| GET    | `/`    | sesión iniciada | Listar categorías (incluye sus tareas)                           |
| DELETE | `/:id` | sesión iniciada | Eliminar una categoría (se eliminan también las tareas que tenía) |

## Datos de prueba (MongoDB)

La API no tiene endpoints para crear usuarios, listas, categorías ni tareas de MongoDB: se cargan directamente con mongosh.

Los `_id` son fijos para que la colección de Postman funcione sin editar nada.

Usuario y lista:

```js
db.users.insertOne({
  _id: ObjectId("665f1c2e8f1b2a0012345600"),
  username: "usuario1",
  email: "usuario1@mail.com",
  deletedAt: null,
});

db.lists.insertOne({
  name: "Mi lista",
  owner: ObjectId("665f1c2e8f1b2a0012345600"),
});
```

Categoría y una tarea que la referencia:

```js
db.categories.insertOne({
  _id: ObjectId("665f1c2e8f1b2a0012345678"),
  name: "Trabajo",
  color: "red",
});

db.tasks.insertOne({
  title: "Preparar informe",
  description: "Informe mensual",
  status: "pending",
  dueDate: new Date("2026-12-31"),
  reminder: { date: new Date("2026-12-30"), type: "email" },
  category: ObjectId("665f1c2e8f1b2a0012345678"),
  owner: ObjectId("665f1c2e8f1b2a0012345600"),
});
```

## Postman

Importar `Recuperatorio-Tareas.postman_collection.json`. Todos los requests tienen la URL y el body con valores fijos (sin variables): solo hay que presionar **Send**, de arriba hacia abajo. El `Register` (`alumno01`) responde 201 la primera vez; si se vuelve a enviar responde 400 porque el usuario ya existe (sirve para probar la validación de unicidad). `Register (usuario nuevo en cada Send)` usa `{{$timestamp}}`, una variable dinámica de Postman que se resuelve sola al enviar, así que se puede enviar todas las veces que haga falta sin modificar nada. Para la carpeta Categories hay que haber cargado antes los datos de prueba de MongoDB y haber hecho el `Login` de esa carpeta (el `DELETE` usa el `_id` fijo de la categoría de prueba).

## Estructura

```
app.js
src/
├── config/        conexiones: sequelize.js y mongoose.js
├── helpers/       bcrypt y jwt
├── middlewares/   auth, validator y validations/
├── models/
│   ├── sequelize/ user, profile, list, task, tag, task_tag
│   └── mongoose/  user, category, task
├── controllers/   auth, categories
└── routes/        auth, categories
```
