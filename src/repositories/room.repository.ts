import { db } from "../prisma/db";

export const createRoom = async (
  name: string,
  capacity: number | null,
  geo: string,
) => {
  const created = await db.orm.public.Room.select(
    "id",
    "name",
    "capacity",
    "geo",
  ).create({ name, capacity, geo });

  return created;
};

export const getRooms = async (role: string) => {
  if (role !== "admin") {
    return await db.orm.public.Room.select("id", "name", "capacity", "geo")
      .where({ isActive: true })
      .all();
  }

  return await db.orm.public.Room.all();
};

export const editRoom = async (id: number, result: object) => {
  return await db.orm.public.Room.where({ id }).updateAll({ ...result });
};

export const deleteRoom = async (id: number) => {
  return await db.orm.public.Room.where({ id }).deleteFirst();
};

export const findExistedRoom = async (id: number) => {
  return await db.orm.public.Room.where({ id }).first();
};
