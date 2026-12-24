import { Router } from "express";
import {
  loginController,
  logoutController,
  registerController,
  changePasswordController,
} from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

export const authRouter: Router = Router();

authRouter.post("/register", registerController);
authRouter.post("/login", loginController);
authRouter.post("/logout", authMiddleware, logoutController);
authRouter.post("/change-password", authMiddleware, changePasswordController);
