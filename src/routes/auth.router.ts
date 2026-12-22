import { Router } from "express";
import { registerController } from "../controllers/auth.controller";

export const authRouter: Router = Router();

authRouter.post("/register", registerController);
