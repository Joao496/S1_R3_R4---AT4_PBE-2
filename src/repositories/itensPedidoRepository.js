import { connection } from "../configs/Database.js";

const itensPedidoRepository = {

    criar: async (item) => {
        const sql = `
            INSERT INTO itensPedidos (PedidoId, ProdutoId, Quantidade, ValorItem)
            VALUES (?, ?, ?, ?)
        `;
        const [result] = await connection.execute(sql, [
            item.pedidoId,
            item.produtoId,
            item.quantidade,
            item.valorItem
        ]);
        return result;
    },

    editar: async (item) => {
        const sql = `
            UPDATE itensPedidos
            SET Quantidade = ?, ValorItem = ?
            WHERE Id = ?
        `;
        const [result] = await connection.execute(sql, [
            item.quantidade,
            item.valorItem,
            item.id
        ]);
        return result;
    },

    deletar: async (id) => {
        const sql = "DELETE FROM itensPedidos WHERE Id = ?";
        const [result] = await connection.execute(sql, [id]);
        return result;
    }

};

export default itensPedidoRepository;