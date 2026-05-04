import { connection } from "../configs/Database.js"

const clienteRepository = {
    criar: async (cliente, telefone, endereco) => {
        const conn = await connection.getConnection();

        try {
            await conn.beginTransaction();

            const sqlCli = 'INSERT INTO clientes (nome, cpf) VALUES (?, ?)';
            const valuesCli = [cliente.nome, cliente.cpf];
            const [rowsCli] = await conn.execute(sqlCli, valuesCli);

            const clienteId = rowsCli.insertId;

            // 🔥 FIX TELEFONE (evita undefined)
            if (telefone) {
                const numeroTelefone = typeof telefone === "object"
                    ? telefone.numero
                    : telefone;

                const sqlTel = 'INSERT INTO telefones (id_cliente, numero) VALUES (?, ?)';
                const valuesTel = [clienteId, numeroTelefone];
                await conn.execute(sqlTel, valuesTel);
            }

            // 🔥 FIX ENDEREÇO (evita undefined no MySQL)
            if (endereco) {
                const sqlEnd = `
                    INSERT INTO enderecos 
                    (id_cliente, cep, logradouro, complemento, bairro, cidade, numero, uf) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                `;

                const valuesEnd = [
                    clienteId,
                    endereco.cep || null,
                    endereco.logradouro || null,
                    endereco.complemento || null,
                    endereco.bairro || null,
                    endereco.cidade || null,
                    endereco.numero || null,
                    endereco.uf || null
                ];

                await conn.execute(sqlEnd, valuesEnd);
            }

            await conn.commit();

            return { clienteId };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },

    atualizar: async (cliente) => {
        const sql = 'UPDATE clientes SET nome = ?, cpf = ? WHERE id = ?';
        const values = [cliente.nome, cliente.cpf, cliente.id];

        const [rows] = await connection.execute(sql, values);
        return rows;
    },

    deletar: async (id) => {
        const sql = 'DELETE FROM clientes WHERE id = ?';
        const values = [id];

        const [rows] = await connection.execute(sql, values);
        return rows;
    },

    selecionar: async () => {
        const sql = `SELECT *
FROM clientes AS c 
INNER JOIN telefones AS t
 ON c.Id = t.id_cliente
 INNER JOIN enderecos as e
	ON c.Id = e.id_cliente`;

        const [rows] = await connection.execute(sql);
        return rows;
    }
}

export default clienteRepository;