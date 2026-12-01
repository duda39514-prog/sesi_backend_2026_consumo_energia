const con = require("../config/db")


const listar = async() => {
    const [resultado] = await con.query(
        "SELECT id, usuarioId, local, equipamento, consumoKwh, mesReferencia, status FROM consumo"
    )
    return resultado
}

const cadastrar = async ({  usuarioId, local, equipamento, consumoKwh, mesReferencia, status }) => {
    const [resultado] = await con.query(
        "INSERT INTO consumo VALUES (DEFAULT, ?, ?, ?, ?, ?, ?)",
        [usuarioId, local, equipamento, consumoKwh, mesReferencia, status]
    )
    return {
        id: resultado.insertId,
        usuarioId,
        local,
        equipamento,
        consumoKwh,
        mesReferencia,
        status
    }
}



module.exports = {
    listar,
    cadastrar
} 