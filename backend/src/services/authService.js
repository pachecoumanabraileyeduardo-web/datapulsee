const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

async function registrarUsuario(nombre, email, password) {
    const [usuarios] = await db.execute(
        "SELECT id FROM usuarios WHERE email = ?",
        [email]
    );

    if (usuarios.length > 0) {
        throw new Error("El correo electrónico ya está registrado");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const [resultado] = await db.execute(
        "INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)",
        [nombre, email, passwordHash]
    );

    return {
        id: resultado.insertId,
        nombre,
        email
    };
}

async function iniciarSesion(email, password) {
    const [usuarios] = await db.execute(
        "SELECT * FROM usuarios WHERE email = ?",
        [email]
    );

    if (usuarios.length === 0) {
        throw new Error("Credenciales incorrectas");
    }

    const usuario = usuarios[0];

    const passwordValida = await bcrypt.compare(
        password,
        usuario.password
    );

    if (!passwordValida) {
        throw new Error("Credenciales incorrectas");
    }

    const token = jwt.sign(
        {
            id: usuario.id,
            email: usuario.email,
            rol: usuario.rol
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        }
    );

    return {
        usuario: {
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            rol: usuario.rol
        },
        token
    };
}

module.exports = {
    registrarUsuario,
    iniciarSesion
};