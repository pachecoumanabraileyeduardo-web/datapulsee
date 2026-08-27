const db = require("../config/db");

async function obtenerFichas() {
    const [fichas] = await db.execute(
        "SELECT id, nombre, estado, descripcion, created_at FROM fichas ORDER BY id"
    );

    return fichas;
}

module.exports = {
    obtenerFichas
};