import { Router } from "express";
import {
  editRoomController,
  roomCreateController,
  roomsController,
  deleteRoomController,
} from "../controllers/room.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

export const roomRouter: Router = Router();

roomRouter.get("/", authMiddleware, roomsController);
roomRouter.post("/", authMiddleware, roomCreateController);
roomRouter.patch("/:id", authMiddleware, editRoomController);
roomRouter.delete("/:id", authMiddleware, deleteRoomController);
