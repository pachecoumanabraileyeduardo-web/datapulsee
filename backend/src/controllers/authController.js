const authService = require("../services/authService");

async function registrar(req, res) {
    try {
        const { nombre, email, password } = req.body;

        if (!nombre || !email || !password) {
            return res.status(400).json({
                message: "Nombre, email y contraseña son obligatorios"
            });
        }

        const usuario = await authService.registrarUsuario(
            nombre,
            email,
            password
        );

        res.status(201).json({
            message: "Usuario registrado correctamente",
            usuario
        });
    } catch (error) {
        console.error(error.message);

        if (error.message === "El correo electrónico ya está registrado") {
            return res.status(409).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}

async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email y contraseña son obligatorios"
            });
        }

        const resultado = await authService.iniciarSesion(
            email,
            password
        );

        res.status(200).json({
            message: "Inicio de sesión exitoso",
            ...resultado
        });
    } catch (error) {
        console.error(error.message);

        if (error.message === "Credenciales incorrectas") {
            return res.status(401).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}

module.exports = {
    registrar,
    login
};