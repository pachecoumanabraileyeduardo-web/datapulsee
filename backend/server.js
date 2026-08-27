const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./src/routes/authRoutes");
const fichasRoutes = require("./src/routes/fichasRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
    res.json({
        message: "DataPulse API funcionando correctamente"
    });
});

// Rutas de autenticación
app.use("/api/auth", authRoutes);

// Ruta protegida de fichas
app.use("/api/fichas", fichasRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor DataPulse ejecutándose en http://localhost:${PORT}`);
});