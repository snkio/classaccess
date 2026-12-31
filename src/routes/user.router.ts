import { Router } from "express";
import { meController, usersController } from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { adminRequire } from "../middlewares/admin.middleware";

export const userRouter: Router = Router();

userRouter.get("/", authMiddleware, adminRequire, usersController);
userRouter.get("/me", authMiddleware, meController);
