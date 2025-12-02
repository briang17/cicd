import { UserModel } from "./UserModel.js";
export interface IUserRepository {
    insertUser: (user: UserModel) => Promise<UserModel>;
    selectById: (id: string) => Promise<UserModel>;
    /*updateUser: (user: UserModel) => Promise<UserModel>;*/
    deleteUser: (id: string) => Promise<UserModel | null>;
}
