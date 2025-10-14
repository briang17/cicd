import { Router } from "express";
import { userRoutes } from "../features/users/UserRoutes.js";

const api_v1 = Router({ mergeParams: true });

api_v1.use("/users", userRoutes);
