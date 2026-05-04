export class Produto {

    #id;
    #idCategoria;
    #nome;
    #valor;
    #caminhoImagem;
    #dataCad;

    constructor(idCategoria, nome, valor, caminhoImagem, id = null){
        this.idCategoria = idCategoria
        this.nome = nome
        this.valor = valor
        this.caminhoImagem = caminhoImagem
        this.id = id
    }

    get id(){
        return this.#id
    }

    set id(value){
        if(value && value <= 0){
            throw new Error("ID inválido")
        }
        this.#id = value
    }

    get idCategoria(){
        return this.#idCategoria
    }

    set idCategoria(value){
        this.validarIdCategoria(value)
        this.#idCategoria = value
    }

    get nome(){
        return this.#nome
    }

    set nome(value){
        this.validarNome(value)
        this.#nome = value
    }

    get valor(){
        return this.#valor
    }

    set valor(value){
        this.validarValor(value)
        this.#valor = value
    }

    get caminhoImagem(){
        return this.#caminhoImagem
    }

    set caminhoImagem(value){
        this.validarPathImagem(value)
        this.#caminhoImagem = value
    }

    validarIdCategoria(value){
        if(!value || value <= 0){
            throw new Error("ID da categoria inválido")
        }
    }

    validarNome(value){
        if(!value || value.trim().length < 3){
            throw new Error("Nome do produto inválido")
        }
    }

    validarValor(value){
        if(!value || value <= 0){
            throw new Error("Valor inválido")
        }
    }

    validarPathImagem(value){
        if(!value){
            throw new Error("Caminho da imagem inválido")
        }
    }

   
    static criar(dados){
        return new Produto(
            dados.idCategoria,
            dados.nome,
            dados.valor,
            dados.caminhoImagem
        )
    }

    static editar(dados, id){
        return new Produto(
            dados.idCategoria,
            dados.nome,
            dados.valor,
            dados.caminhoImagem,
            id
        )
    }

}

export default Produto; 