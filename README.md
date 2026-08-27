# DataPulse

Plataforma de procesamiento y análisis de datos. Proyecto formativo — evidencia
**GA8-220501096-AA1-EV02: Módulos integrados** (SENA, ADSO, fichas 3235901-3235902-3235904).

## Arquitectura

Arquitectura desacoplada de dos módulos independientes que se integran mediante
una API REST:

```
Usuario → Front-end (React) → Back-end (Express API) → MySQL
```

- **backend/**: API REST en Node.js + Express. Expone autenticación (JWT) y
  consulta de fichas.
- **frontend/**: Aplicación en React (Vite). Consume la API para iniciar
  sesión y mostrar el panel de fichas.
- **database/**: Script SQL con el esquema de la base de datos.

## Requisitos

- Node.js 18 o superior
- MySQL 8.x (o MariaDB equivalente)
- npm

## 1. Base de datos

1. Abrir MySQL (por ejemplo con MySQL Workbench, XAMPP o la terminal `mysql -u root -p`).
2. Ejecutar el script `database/schema.sql`. Esto crea la base de datos
   `datapulse_dev` con las tablas `usuarios` y `fichas`, y algunos datos de
   ejemplo en `fichas`.

```bash
mysql -u root -p < database/schema.sql
```

## 2. Backend

```bash
cd backend
npm install
```

Revisar el archivo `.env` (ya incluido para el ambiente de desarrollo) y
ajustar `DB_USER` / `DB_PASSWORD` según la instalación local de MySQL:

```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root123
DB_NAME=datapulse_dev
JWT_SECRET=datapulse_clave_secreta_desarrollo_2026
JWT_EXPIRES_IN=1h
```

Levantar el servidor:

```bash
npm run dev
```

El servidor queda escuchando en `http://localhost:3000`. La ruta raíz
(`GET /`) responde con un mensaje de confirmación.

## 3. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite indicará la URL local (por defecto `http://localhost:5173`). Abrir esa
URL en el navegador.

## 4. Probar el recorrido completo

1. Crear un usuario de prueba llamando al endpoint de registro (con Postman,
   Thunder Client o curl):

   ```
   POST http://localhost:3000/api/auth/register
   Content-Type: application/json

   {
     "nombre": "Aprendiz Prueba",
     "email": "prueba@datapulse.com",
     "password": "123456"
   }
   ```

2. En la aplicación web, iniciar sesión con ese correo y contraseña.
3. Al iniciar sesión, la aplicación consulta automáticamente `/api/fichas`
   (con el token JWT) y muestra el listado de fichas en el panel.

Ese recorrido — formulario → API de autenticación → token → API de fichas →
base de datos → pantalla — es la evidencia de integración de extremo a
extremo del sistema.

## Endpoints de la API

| Método | Ruta                | Protegida | Descripción                          |
|--------|---------------------|-----------|---------------------------------------|
| GET    | /                   | No        | Estado del servidor                   |
| POST   | /api/auth/register  | No        | Registra un usuario nuevo             |
| POST   | /api/auth/login     | No        | Autentica y devuelve un token JWT     |
| GET    | /api/fichas         | Sí (JWT)  | Devuelve el listado de fichas         |

## Estructura del proyecto

```
DataPulse/
├── backend/
│   ├── server.js
│   └── src/
│       ├── config/db.js
│       ├── controllers/  (authController.js, fichasController.js)
│       ├── middleware/   (authMiddleware.js)
│       ├── routes/       (authRoutes.js, fichasRoutes.js)
│       └── services/     (authService.js, fichasService.js)
├── frontend/
│   └── src/ (App.jsx, main.jsx, ...)
└── database/
    └── schema.sql
```
