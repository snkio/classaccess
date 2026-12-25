import { Router } from "express";
import { roomCreateController } from "../controllers/room.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

export const roomRouter: Router = Router();

roomRouter.post("/", authMiddleware, roomCreateController);
