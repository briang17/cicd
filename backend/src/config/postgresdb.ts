import { Pool } from "pg";
import env from "./env.js";

const dbConnectionConfig = {
    user: env.POSTGRES_DB_USER,
    database: env.POSTGRES_DB_NAME,
    password: env.POSTGRES_DB_PASSWORD,
    port: env.POSTGRES_PORT,
    host: env.POSTGRES_HOST,
};

const poolConfig = {
    max: 20,
    idleTimeoutMillis: 30000,
};

export const postgresPool = new Pool({ ...dbConnectionConfig, ...poolConfig });
