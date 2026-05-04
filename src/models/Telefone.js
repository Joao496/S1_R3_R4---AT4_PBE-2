export class Telefone {

    #id;
    #id_cliente;
    #numero;
    

    constructor(pId_cliente, numero, id = null){
        this.id_cliente = pId_cliente
        this.numero = numero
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

    get id_cliente(){
        return this.#id_cliente
    }

    set id_cliente(value){
        this.validarIdCliente(value)
        this.#id_cliente = value
    }

    get numero(){
        return this.#numero
    }

    set numero(value){
        this.validarNumero(value)
        this.#numero = value
    }

    validarIdCliente(value){
        if(!value || value <= 0){
            throw new Error("ID do cliente inválido")
        }
    }

    validarNumero(value){
        if(!value || value.trim().length < 8){
            throw new Error("Número de telefone inválido")
        }
    }

    static criar(dados){
        return new Telefone(
            dados.id_cliente,
            dados.numero
        )
    }

    static editar(dados, id){
        return new Telefone(
            dados.id_cliente,
            dados.numero,
            id
        )
    }

}

export default Telefone;