import { Cliente } from  "../models/Cliente.js";
import clienteRepository from "../repositories/clienteRepository.js"
import axios from "axios";
import { Endereco } from "../models/Endereco.js";
import { Telefone } from "../models/Telefone.js";

const clienteController = {

    criar: async (req, res) => {
        try{
            const { nome, cpf, telefone, endereco } = req.body;

            const cliente = Cliente.criar({ nome, cpf });

            // ✔ agora retorna corretamente o clienteId
            const result = await clienteRepository.criar(cliente, telefone, endereco);
            const clienteId = result.clienteId;

            let novoEndereco = null;
            if(endereco){
                const dadosCep = await consultaCep(endereco.cep);

                novoEndereco = Endereco.criar({
                    id_cliente: clienteId, 
                    cep: endereco.cep,
                    logradouro: dadosCep.logradouro,
                    bairro: dadosCep.bairro,
                    cidade: dadosCep.localidade,
                    uf: dadosCep.uf,
                    numero: endereco.numero,
                    complemento: endereco.complemento
                });
            }

            let novoTelefone = null;
            if(telefone){
                novoTelefone = Telefone.criar({
                    id_cliente: clienteId, 
                    numero: typeof telefone === "object" ? telefone.numero : telefone
                });
            }

            res.status(201).json({ result });

        }catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Ocorreu um erro no servidor',
                errorMessage: error.message
            });
        }
    },

    atualizar: async (req, res) =>{
        try {
            const id = Number(req.query.id);
            const { nome, cpf } = req.body;

            const cliente = Cliente.editar({nome, cpf}, id);
            const result = await clienteRepository.atualizar(cliente);

            res.status(200).json({ result });
            
        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Ocorreu um erro no servidor',
                errorMessage: error.message
            });
        }
    },

    deletar: async (req, res) =>{
        try {
            const id = Number(req.params.id);
            const result = await clienteRepository.deletar(id);

            res.status(200).json({ result });
            
        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Ocorreu um erro no servidor',
                errorMessage: error.message
            });
        }
    },

    selecionar: async (req, res) =>{
        try {
            const result = await clienteRepository.selecionar();
            res.status(200).json({ result });
            
        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Ocorreu um erro no servidor',
                errorMessage: error.message
            });
        }
    }

};

export default clienteController;


async function consultaCep(cep) {   
    try {
        const respApi = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);

        if (respApi.data.erro){
            throw new Error('CEP não encontrado');
        }

        return respApi.data;

    } catch (error) {
        console.error(error);
        throw new Error("Erro ao buscar o CEP");
    }
}