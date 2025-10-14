import { UserModel } from "./UserModel.js";
import { UserService } from "./UserService.js";
import { Request, Response } from "express";

export class UserController {
    constructor(private readonly userService: UserService) {}

    async getUserById(req: Request, res: Response): Promise<void> {
        const { id } = req.body;
        const result = await this.userService.getUserById(id);

        res.json({
            data: result,
        });
    }
    async createUser(req: Request, res: Response): Promise<void> {
        const { user } = req.body;

        const result = await this.userService.saveUser(user);
    }
}
