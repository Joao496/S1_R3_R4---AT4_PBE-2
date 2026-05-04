export class Endereco {

    #id;
    #id_cliente;
    #cep;
    #logradouro;
    #complemento;
    #bairro;
    #cidade;
    #numero;
    #uf;

    constructor(pIdCliente, pCep, pLogradouro, pNumero, pBairro, pCidade, pUf, pComplemento = '', pId = null){
        this.id_cliente = pIdCliente;
        this.cep = pCep;
        this.logradouro = pLogradouro;
        this.numero = pNumero;
        this.bairro = pBairro;
        this.cidade = pCidade;
        this.uf = pUf;
        this.complemento = pComplemento;
        this.#id = pId;
    }



    get id(){
        return this.#id;
    }

    set id(value){
        this.#validarId(value);
        this.#id = value;
    }

    get id_cliente(){
        return this.#id_cliente;
    }

    set id_cliente(value){
        this.#validarIdCliente(value);
        this.#id_cliente = value;
    }

    get cep(){
        return this.#cep;
    }

    set cep(value){
        this.#validarCep(value);
        this.#cep = value;
    }

    get logradouro(){
        return this.#logradouro;
    }

    set logradouro(value){
        this.#validarLogradouro(value);
        this.#logradouro = value;
    }

    get complemento(){
        return this.#complemento;
    }

    set complemento(value){
        this.#validarComplemento(value);
        this.#complemento = value;
    }

    get bairro(){
        return this.#bairro;
    }

    set bairro(value){
        this.#validarBairro(value);
        this.#bairro = value;
    }

    get cidade(){
        return this.#cidade;
    }

    set cidade(value){
        this.#validarCidade(value);
        this.#cidade = value;
    }

    get numero(){
        return this.#numero;
    }

    set numero(value){
        this.#validarNumero(value);
        this.#numero = value;
    }

    get uf(){
        return this.#uf;
    }

    set uf(value){
        this.#validarUf(value);
        this.#uf = value.toUpperCase();
    }

    

    #validarId(value){
        if(value && value <= 0){
            throw new Error('O valor do ID não corresponde ao esperado');
        }
    }

    #validarIdCliente(value){
        if(!value || value <= 0){
            throw new Error('O id_cliente é obrigatório e deve ser válido');
        }
    }

    #validarCep(value){
        if(!value || value.trim().length !== 8){
            throw new Error('O CEP deve conter exatamente 8 caracteres');
        }
    }

    #validarLogradouro(value){
        if(!value || value.trim().length < 3 || value.trim().length > 100){
            throw new Error('O logradouro deve ter entre 3 e 100 caracteres');
        }
    }

    #validarComplemento(value){
        if(value && value.trim().length > 100){
            throw new Error('O complemento deve ter no máximo 100 caracteres');
        }
    }

    #validarBairro(value){
        if(!value || value.trim().length < 2 || value.trim().length > 60){
            throw new Error('O bairro deve ter entre 2 e 60 caracteres');
        }
    }

    #validarCidade(value){
        if(!value || value.trim().length < 2 || value.trim().length > 60){
            throw new Error('A cidade deve ter entre 2 e 60 caracteres');
        }
    }

    #validarNumero(value){
        if(!value || value.toString().trim().length === 0){
            throw new Error('O número é obrigatório');
        }
    }

    #validarUf(value){
        if(!value || value.trim().length !== 2){
            throw new Error('UF deve conter exatamente 2 caracteres');
        }
    }

    

    static criar(dados){
        return new Endereco(
            dados.id_cliente,
            dados.cep,
            dados.logradouro,
            dados.numero,
            dados.bairro,
            dados.cidade,
            dados.uf,
            dados.complemento || '',
            null
        );
    }

    static editar(dados, id){
        return new Endereco(
            dados.id_cliente,
            dados.cep,
            dados.logradouro,
            dados.numero,
            dados.bairro,
            dados.cidade,
            dados.uf,
            dados.complemento || '',
            id
        );
    }

}