# Práctica 8 - API REST de productos con MVC y JWT

API REST desarrollada con **Node.js**, **Express** y **Mongoose** para gestionar productos en **MongoDB**, organizada con la arquitectura **MVC** y con autenticación de usuarios mediante **JWT**.

## Estructura del proyecto

```
├── app.js
├── models/
│   ├── Producto.js
│   └── Usuario.js
├── controllers/
│   ├── productoController.js
│   └── authController.js
├── routes/
│   ├── productoRoutes.js
│   └── authRoutes.js
└── middlewares/
    └── auth.js
```

## Cómo ejecutar

```bash
npm install
npm run dev
```

Crea un archivo `.env` con estas variables:

```
MONGODB_URI=tu_cadena_de_conexion
PORT=3000
JWT_SECRET=tu_clave_secreta
```

El servidor corre en `http://localhost:3000`

## Endpoints

| Método | Ruta              | Acción                          | Acceso         |
|--------|-------------------|---------------------------------|----------------|
| POST   | `/auth/registro`  | Registrar un usuario            | Público        |
| POST   | `/auth/login`     | Iniciar sesión y recibir token  | Público        |
| GET    | `/productos`      | Listar todos los productos      | Público        |
| GET    | `/productos/:id`  | Obtener un producto por id      | Público        |
| POST   | `/productos`      | Crear un producto               | Requiere token |
| PUT    | `/productos/:id`  | Actualizar un producto          | Requiere token |
| DELETE | `/productos/:id`  | Eliminar un producto            | Requiere token |

Para las rutas protegidas se envía el encabezado `Authorization: Bearer TU_TOKEN`.