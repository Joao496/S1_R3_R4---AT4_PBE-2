import { Produto } from "../models/Produtos.js"
import produtoRepository from "../repositories/produtoRepository.js"

const produtoController = {

    criar: async (req, res) => {

        try{

            
            const idCategoria = Number(req.body.idCategoria)
            const {nome} = req.body;
            const valor = Number(req.body.valor)
            const caminhoImagem = `/uploads/images/${req.file.filename}`;

            console.log({idCategoria, nome, valor, caminhoImagem});

            const produto = Produto.criar({
                idCategoria,
                nome,
                valor,
                caminhoImagem
            })


            const result = await produtoRepository.criar(produto)

            res.status(201).json({
                message: "Produto criado com sucesso",
                result
            })

        }catch(error){

            console.log(error)

            res.status(500).json({
                message: "Erro no servidor",
                error: error.message
            })

        }

    },

    atualizar: async (req, res) => {

        try{

            const id = Number(req.query.id)

            const { idCategoria, nome, valor} = req.body;
            const caminhoImagem = `/uploads/images/${req.file.filename}`;

            const produto = Produto.editar({
                idCategoria,
                nome,
                valor,
                caminhoImagem,
            }, id)

            const result = await produtoRepository.editar(produto)

            res.status(200).json({
                message: "Produto atualizado",
                result
            })

        }catch(error){

            console.log(error)

            res.status(500).json({
                message: "Erro no servidor",
                error: error.message
            })

        }

    },

    selecionar: async (req, res) => {

        try{

            const result = await produtoRepository.selecionar()

            res.status(200).json(result)

        }catch(error){

            console.log(error)

            res.status(500).json({
                message: "Erro no servidor"
            })

        }

    },

    deletar: async (req, res) => {

        try{

            const id = Number(req.params.id)

            const result = await produtoRepository.deletar(id)

            res.status(200).json({
                message: "Produto deletado",
                result
            })

        }catch(error){

            console.log(error)

            res.status(500).json({
                message: "Erro no servidor"
            })

        }

    }

}

export default produtoController