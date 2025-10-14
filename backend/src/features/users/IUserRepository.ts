import { UserModel } from "./UserModel.js";
export interface IUserRepository {
    insertUser: (user: UserModel) => Promise<UserModel>;
    selectById: (userId: string) => Promise<UserModel>;
    /*updateUser: (user: UserModel) => Promise<UserModel>;
    deleteUser: (userId: string) => Promise<boolean>;*/
}
