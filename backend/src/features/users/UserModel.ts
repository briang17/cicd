import { randomUUID } from "node:crypto";

export class UserModel {
    constructor(
        private readonly id: string,
        private name: string,
    ) {}

    static create(name: string) {
        const id = randomUUID();

        if (name.length < 2) throw new Error("Name is too short.");

        return new UserModel(id, name);
    }

    static fromDB(user: Record<string, any>) {
        return new UserModel(user.id, user.name);
    }

    getId() {
        return this.id;
    }

    getName() {
        return this.name;
    }

    setName(name: string) {
        this.name = name;
        return this;
    }
}

class User {
    private id: string | undefined;
    private name: string | undefined;

    constructor(id?: string, name?: string) {
        this.name = name;
        this.id = id;
    }
}
