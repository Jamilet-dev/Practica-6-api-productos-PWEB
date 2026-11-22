# Práctica 6 - API REST de productos

API REST desarrollada con **Node.js** y **Express** para gestionar un catálogo de productos en memoria mediante operaciones CRUD completas.

## Cómo ejecutar

```bash
npm install
npm run dev
```

El servidor corre en `http://localhost:3000`

## Endpoints

| Método | Ruta              | Acción                    | Estado       |
|--------|-------------------|---------------------------|--------------|
| GET    | `/productos`      | Listar todos los productos| Implementado |
| GET    | `/productos/:id`  | Obtener un producto por id| Implementado |
| POST   | `/productos`      | Crear un nuevo producto   | Implementado |
| PUT    | `/productos/:id`  | Actualizar un producto    | Implementado |
| DELETE | `/productos/:id`  | Eliminar un producto      | Implementado |
