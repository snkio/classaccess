import * as roomRepository from "../repositories/room.repository";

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
