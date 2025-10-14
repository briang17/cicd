import { Pool } from "pg";
import { IUserRepository } from "./IUserRepository.js";
import { UserModel } from "./UserModel.js";
export class PostgresUserRepository implements IUserRepository {
    constructor(private readonly pool: Pool) {}

    async insertUser(user: UserModel) {
        const connection = await this.pool.connect();
        const insertUserSQL = `INSERT INTO users (id, name) VALUES ($1, $2)`;
        const result = await connection.query(insertUserSQL, [
            user.getId(),
            user.getName(),
        ]);

        return result.rows[0];
    }

    async selectById(id: string) {
        const connection = await this.pool.connect();

        const selectUserSQL = `SELECT (id, name) FROM users WHERE id = $1`;

        const result = await connection.query(selectUserSQL, [id]);

        return result.rows[0];
    }
}
