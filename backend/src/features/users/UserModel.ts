import { randomUUID, UUID } from "node:crypto";

export class UserModel {
    constructor(
        private readonly id: UUID,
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

    getId(): UUID {
        return this.id;
    }

    getName(): string {
        return this.name;
    }

    setName(name: string) {
        this.name = name;
        return this;
    }
}
