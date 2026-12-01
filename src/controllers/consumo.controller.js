/*controller: req res*/
/*Importar model*/
const consumomodel = require("../models/consumo.model")

const cadastrar = async (req, res) => {
    const resposta = await consumomodel.cadastrar(req.body)
    res.status(201).json(resposta).end()
}

const listar = async(req, res) => {
    const resposta = await consumomodel.listar()
    res.status(200).json(resposta).end()
}

module.exports = {
    listar,
    cadastrar
}

   