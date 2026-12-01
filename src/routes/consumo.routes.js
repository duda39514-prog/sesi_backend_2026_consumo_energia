const express = require("express")
const routes = express.Router()

const {
    listar,
    cadastrar
    } = require("../controllers/consumo.controller")

routes.get("/listar", listar)
routes.post("/cadastrar", cadastrar)

module.exports = routes