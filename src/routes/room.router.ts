import { Router } from "express";
import {
  roomCreateController,
  roomsController,
} from "../controllers/room.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

export const roomRouter: Router = Router();

roomRouter.get("/", authMiddleware, roomsController);
roomRouter.post("/", authMiddleware, roomCreateController);
