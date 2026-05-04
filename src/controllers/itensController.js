import { ItemPedido } from "../models/itensPedido.js";
import itensPedidoRepository from "../repositories/itensPedidoRepository.js";
import pedidoRepository from "../repositories/pedidoRepository.js";

const itensController = {

    adicionar: async (req, res) => {
        try {
            const dados = req.body;

            const item = ItemPedido.criar(dados);

            await itensPedidoRepository.criar(item);

            await pedidoRepository.atualizarSubtotal(item.pedidoId);

            res.status(201).json({ message: "Item adicionado" });

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    editar: async (req, res) => {
        try {
            const id = Number(req.params.id);

            const item = ItemPedido.editar(req.body, id);

            await itensPedidoRepository.editar(item);

            await pedidoRepository.atualizarSubtotal(item.pedidoId);

            res.json({ message: "Item atualizado" });

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    deletar: async (req, res) => {
        try {
            const id = Number(req.params.id);
            const { pedidoId } = req.body;

            await itensPedidoRepository.deletar(id);

            await pedidoRepository.atualizarSubtotal(pedidoId);

            res.json({ message: "Item removido" });

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

};

export default itensController;