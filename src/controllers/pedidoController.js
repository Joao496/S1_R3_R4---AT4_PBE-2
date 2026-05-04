import { Pedido } from "../models/Pedido.js";
import pedidoRepository from "../repositories/pedidoRepository.js";
import { connection } from "../configs/Database.js"; // Conexão com o banco

const pedidoController = {

    criar: async (req, res) => {
        try {
            const { clienteId } = req.body;

            // Verificando se o clienteId existe no banco de dados
            const [cliente] = await connection.execute('SELECT id FROM clientes WHERE id = ?', [clienteId]);

            if (cliente.length === 0) {
                return res.status(400).json({ error: "Cliente não encontrado" });
            }

            // Criar o pedido
            const pedido = Pedido.criar({ clienteId });

            const result = await pedidoRepository.criar(pedido);

            res.status(201).json(result);

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    atualizarStatus: async (req, res) => {
        try {
            const { status } = req.body;
            const id = Number(req.params.id);

            // Validando se o pedido existe
            const [pedidoExistente] = await connection.execute('SELECT id FROM pedidos WHERE id = ?', [id]);

            if (pedidoExistente.length === 0) {
                return res.status(404).json({ error: "Pedido não encontrado" });
            }

            const pedido = Pedido.editarStatus(status, id);

            const result = await pedidoRepository.atualizarStatus(pedido);

            res.json(result);

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // ✅ ADICIONADO (SÓ ISSO QUE FALTAVA)
    selecionar: async (req, res) => {
        try {
            const [rows] = await connection.execute(`
                SELECT * FROM pedidos
            `);

            res.status(200).json(rows);

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

};

export default pedidoController;