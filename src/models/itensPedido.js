export class ItemPedido {
    #id;
    #pedidoId;
    #produtoId;
    #quantidade;
    #valorItem;

    constructor(pedidoId, produtoId, quantidade, valorItem, id = null) {
        this.pedidoId = pedidoId;
        this.produtoId = produtoId;
        this.quantidade = quantidade;
        this.valorItem = valorItem;
        this.id = id;
    }

    get id() { return this.#id; }
    set id(value) {
        if (value && value <= 0) throw new Error("ID inválido");
        this.#id = value;
    }

    set pedidoId(value) {
        if (!value) throw new Error("Pedido inválido");
        this.#pedidoId = value;
    }

    set produtoId(value) {
        if (!value) throw new Error("Produto inválido");
        this.#produtoId = value;
    }

    set quantidade(value) {
        if (!value || value <= 0) throw new Error("Quantidade inválida");
        this.#quantidade = value;
    }

    set valorItem(value) {
        if (!value || value <= 0) throw new Error("Valor inválido");
        this.#valorItem = value;
    }

    get subtotal() {
        return this.#quantidade * this.#valorItem;
    }

    static criar(dados) {
        return new ItemPedido(
            dados.pedidoId,
            dados.produtoId,
            dados.quantidade,
            dados.valorItem
        );
    }

    static editar(dados, id) {
        return new ItemPedido(
            dados.pedidoId,
            dados.produtoId,
            dados.quantidade,
            dados.valorItem,
            id
        );
    }
}