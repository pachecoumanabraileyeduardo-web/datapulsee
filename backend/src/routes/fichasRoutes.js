const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const fichasController = require("../controllers/fichasController");

router.get("/", authMiddleware, fichasController.obtenerFichas);

module.exports = router;