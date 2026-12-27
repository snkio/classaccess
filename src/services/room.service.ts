import * as roomRepository from "../repositories/room.repository";
import { AppError } from "../utils/AppError";

export const createNewRoom = async (
  name: string,
  capacity: number | null,
  geo: string,
) => {
  const created = await roomRepository.createRoom(name, capacity, geo);

  return created;
};

export const roomsList = async (role: string) => {
  return await roomRepository.getRooms(role);
};

export const editRoomInfo = async (id: number, result: object) => {
  return await roomRepository.editRoom(id, result);
};

export const roomDelete = async (id: number) => {
  const room = await roomRepository.deleteRoom(id);

  if (!room) throw new AppError("Room not found", 404);
};

export const findRoomById = async (id: number) => {
  const room = await roomRepository.findExistedRoom(id);

  if (!room) throw new AppError("Room not found", 404);

  return room;
};
