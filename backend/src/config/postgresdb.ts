import { Pool } from "pg";

const dbConnectionConfig = {
    user: "paperuser",
    database: "paperdb",
    password: "password",
    port: 5432,
    host: "paperdb",
};

const poolConfig = {
    max: 20,
    idleTimeoutMillis: 30000,
};

export const postgresPool = new Pool({ ...dbConnectionConfig, ...poolConfig });
