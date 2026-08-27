const fichasService = require("../services/fichasService");

async function obtenerFichas(req, res) {
    try {
        const fichas = await fichasService.obtenerFichas();

        res.status(200).json({
            message: "Fichas obtenidas correctamente",
            usuario: req.usuario,
            fichas
        });
    } catch (error) {
        console.error("Error al obtener fichas:", error.message);

        res.status(500).json({
            message: "Error al obtener las fichas"
        });
    }
}

module.exports = {
    obtenerFichas
};