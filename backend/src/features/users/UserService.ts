import { UserModel } from "./UserModel.js";
import { IUserRepository } from "./IUserRepository.js";

export class UserService {
    private readonly repository: IUserRepository;
    constructor(repository: IUserRepository) {
        this.repository = repository;
    }

    async saveUser(userData: Record<string, any>) {
        const user = UserModel.create(userData.name);
        const result = await this.repository.insertUser(user);

        return result;
    }
    async getUserById(id: string): Promise<UserModel> {
        const result = await this.repository.selectById(id);
        return result;
    }
}
