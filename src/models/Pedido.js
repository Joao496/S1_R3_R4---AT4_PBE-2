import { status } from "../enum/statusPedido.js";

export class Pedido {
    #id;
    #clienteId;
    #subTotal;
    #status;

    constructor(clienteId, subTotal = 0, statusPedido = status.ABERTO, id = null) {
        this.clienteId = clienteId;
        this.subTotal = subTotal;
        this.status = statusPedido;
        this.id = id;
    }

    get id() { return this.#id; }
    set id(value) {
        if (value && value <= 0) throw new Error("ID inválido");
        this.#id = value;
    }

    get clienteId() { return this.#clienteId; }
    set clienteId(value) {
        if (!value || value <= 0) throw new Error("Cliente inválido");
        this.#clienteId = value;
    }

    get subTotal() { return this.#subTotal; }
    set subTotal(value) {
        if (value < 0) throw new Error("Subtotal inválido");
        this.#subTotal = value;
    }

    get status() { return this.#status; }
    set status(value) {
        if (!Object.values(status).includes(value)) {
            throw new Error("Status inválido");
        }
        this.#status = value;
    }

    static criar(dados) {
        return new Pedido(dados.clienteId);
    }

    static editarStatus(statusPedido, id) {
        return new Pedido(null, 0, statusPedido, id);
    }
}