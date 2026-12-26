import { type Request, type Response, type NextFunction } from "express";
import * as roomService from "../services/room.service";
import * as roomSchemas from "../schemas/room.schema";

export const roomCreateController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (res.locals.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  const result = roomSchemas.roomCreateSchema.parse(req.body);

  const { name, capacity = null, geo = "" } = result;

  try {
    const room = await roomService.createNewRoom(name, capacity, geo);

    return res.json({ message: "Room was successfully created", room });
  } catch (error) {
    next(error);
  }
};

export const roomsController = async (req: Request, res: Response) => {
  const rooms = await roomService.roomsList(res.locals.user.role);

  return res.json({ rooms });
};

export const editRoomController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (res.locals.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  const { id } = roomSchemas.querySchema.parse(req.params);

  const result = roomSchemas.roomEditSchema.parse(req.body);

  try {
    const update = await roomService.editRoomInfo(id, result);

    return res.json({ update });
  } catch (error) {
    next(error);
  }
};

export const deleteRoomController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (res.locals.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  const { id } = roomSchemas.querySchema.parse(req.params);

  try {
    await roomService.roomDelete(id);

    return res.json({ message: "Room was successfully deleted" });
  } catch (error) {
    next(error);
  }
};
