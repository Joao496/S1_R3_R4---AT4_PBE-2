import mysql from 'mysql2/promise';
import 'dotenv/config';


class Database {
    static #instance = null;
    #pool

    
    #createPool() {
        this.#pool = mysql.createPool({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_DATABASE, 
            port: process.env.DB_PORT || 3306,
            waitForConnections: true,
            connectionLimit: 100,
            queueLimit: 0
        });
    }

    constructor() {
        this.#createPool(); 
    }

    static getInstance() {
        if (!Database.#instance) {
            Database.#instance = new Database(); 
        }
        return Database.#instance;
    }

    getPool() {
        return this.#pool;
    }
}


export const connection = Database.getInstance().getPool();