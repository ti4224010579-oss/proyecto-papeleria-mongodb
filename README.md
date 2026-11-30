# Sistema de Control de Inventario de Papelería (MongoDB Atlas)

Aplicación web CRUD desarrollada con **Node.js, Express y Mongoose** conectada a una base de datos no relacional en la nube mediante **MongoDB Atlas**.

## Estructura del Proyecto
- `config/db.js`: Módulo de conexión asíncrona a MongoDB Atlas mediante variables de entorno.
- `models/Producto.js`: Esquema y modelo de la colección `productos`.
- `models/Movimiento.js`: Esquema y modelo de la colección `movimientos` (bitácora automática de altas, actualizaciones y bajas).
- `routes/productosRoutes.js`: Endpoints REST para operaciones CRUD (`POST`, `GET`, `PUT`, `DELETE`).
- `public/index.html`: Interfaz web en tema claro para gestionar el inventario y visualizar movimientos en tiempo real.
- `server.js`: Servidor principal Express.

## Instalación y Ejecución
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Crear un archivo `.env` basado en `.env.example` y colocar tu cadena `MONGO_URI` de MongoDB Atlas.
3. Iniciar el servidor:
   ```bash
   npm start
   ```
4. Abrir en el navegador: `http://localhost:3000`
