import { type Request, type Response } from "express";
import * as roomService from "../services/room.service";
import { roomCreateSchema } from "../schemas/room.schema";
import { AppError } from "../utils/AppError";

export const roomCreateController = async (req: Request, res: Response) => {
  if (res.locals.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  const result = roomCreateSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: result.error.issues.map((item) => ({
        path: item.path,
        message: item.message,
      })),
    });
  }

  const { name, capacity = null, geo } = result.data;

  try {
    const room = await roomService.createNewRoom(name, capacity, geo);

    return res.json({ message: "Room was successfully created", room });
  } catch (error) {
    console.error("Error:", error);

    if (error instanceof AppError) {
      return res.status(error.httpCode).json({ message: error.message });
    }

    res.status(500).json({ message: "Internal Server Error" });
  }
};
