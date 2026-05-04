import { connection } from "../configs/Database.js";

const pedidoRepository = {

    criar: async (pedido) => {
        const sql = "INSERT INTO pedidos (ClienteId, SubTotal, status) VALUES (?, ?, ?)";
        const [result] = await connection.execute(sql, [
            pedido.clienteId,
            pedido.subTotal,
            pedido.status
        ]);
        return result;
    },

    atualizarStatus: async (pedido) => {
        const sql = "UPDATE pedidos SET status = ? WHERE id = ?";
        const [result] = await connection.execute(sql, [
            pedido.status,
            pedido.id
        ]);
        return result;
    },

    atualizarSubtotal: async (pedidoId) => {
        const sql = `
            UPDATE pedidos 
            SET SubTotal = (
                SELECT IFNULL(SUM(Quantidade * ValorItem), 0)
                FROM itensPedidos
                WHERE PedidoId = ?
            )
            WHERE Id = ?
        `;
        await connection.execute(sql, [pedidoId, pedidoId]);
    }

};

export default pedidoRepository;