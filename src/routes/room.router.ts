import { Router } from "express";
import {
  editRoomController,
  roomCreateController,
  roomsController,
  deleteRoomController,
} from "../controllers/room.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { adminRequire } from "../middlewares/admin.middleware";

export const roomRouter: Router = Router();

roomRouter.get("/", authMiddleware, roomsController);
roomRouter.post("/", authMiddleware, adminRequire, roomCreateController);
roomRouter.patch("/:id", authMiddleware, adminRequire, editRoomController);
roomRouter.delete("/:id", authMiddleware, adminRequire, deleteRoomController);
