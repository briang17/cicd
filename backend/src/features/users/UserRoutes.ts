import { Router } from "express";
import { postgresPool } from "../../config/postgresdb.js";
import { UserService } from "./UserService.js";
import { UserController } from "./UserController.js";
import { PostgresUserRepository } from "./PostgresUserRepository.js";

const postgresUserRepository = new PostgresUserRepository(postgresPool);
const userService = new UserService(postgresUserRepository);
const userController = new UserController(userService);

export const userRoutes = Router({ mergeParams: true });

userRoutes.get("/:id", userController.getUserById);
userRoutes.post("/", userController.createUser);
