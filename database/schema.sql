-- =========================================================
-- DataPulse - Esquema de base de datos
-- Motor: MySQL 8.x
-- Base de datos usada en desarrollo: datapulse_dev (ver backend/.env)
-- =========================================================

CREATE DATABASE IF NOT EXISTS datapulse_dev
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE datapulse_dev;

-- ---------------------------------------------------------
-- Tabla: usuarios
-- Usada por el módulo de autenticación (authService.js)
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,      -- hash generado con bcryptjs
    rol VARCHAR(30) NOT NULL DEFAULT 'usuario',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------
-- Tabla: fichas
-- Usada por el módulo de fichas (fichasService.js)
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS fichas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    estado VARCHAR(30) NOT NULL DEFAULT 'activa',
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------
-- Datos de ejemplo para poder probar el sistema de inmediato
-- ---------------------------------------------------------
INSERT INTO fichas (nombre, estado, descripcion) VALUES
('Ficha 3235901', 'activa', 'Análisis y Desarrollo de Software - Grupo 1'),
('Ficha 3235902', 'activa', 'Análisis y Desarrollo de Software - Grupo 2'),
('Ficha 3235904', 'en revisión', 'Análisis y Desarrollo de Software - Grupo 3');

-- Nota: el usuario de prueba se crea a través del endpoint
-- POST /api/auth/register (no se inserta aquí porque la contraseña
-- debe quedar hasheada con bcrypt, no en texto plano).
