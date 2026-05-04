import { connection } from "../configs/Database.js"

const produtoRepository = {

    criar: async (produto) => {

        const sql = `
        INSERT INTO produtos
        (idCategoria, nomeProduto, valorProduto, caminhoImagem)
        VALUES (?, ?, ?, ?)
        `

        const values = [
            produto.idCategoria,
            produto.nome,
            produto.valor,
            produto.caminhoImagem
        ]

        const [rows] = await connection.execute(sql, values)

        return rows
    },

    editar: async (produto) => {

        const sql = `
        UPDATE produtos
        SET nomeProduto=?, valorProduto=?
        WHERE idProduto=?
        `

        const values = [
            produto.nome,
            produto.valor,
            produto.id
        ]

        const [rows] = await connection.execute(sql, values)

        return rows
    },

    selecionar: async () => {

        const sql = "SELECT * FROM produtos"

        const [rows] = await connection.execute(sql)

        return rows
    },

    deletar: async (id) => {

        const sql = "DELETE FROM produtos WHERE idProduto=?"

        const values = [id]

        const [rows] = await connection.execute(sql, values)

        return rows
    }

}

export default produtoRepository