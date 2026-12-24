import { Router } from "express";
import { meController, usersController } from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

export const userRouter: Router = Router();

userRouter.get("/", authMiddleware, usersController);
userRouter.get("/me", authMiddleware, meController);
