const express = require("express");
const categoriaRoutes = require("./categoriaRoutes");
const tarefaRoutes = require("./tarefaRoutes");
const router = express.Router();

router.use("/tarefas", tarefaRoutes);
// Sprint 2: a rota de /categorias entra aqui.

router.use("/categorias", categoriaRoutes);

module.exports = router;
