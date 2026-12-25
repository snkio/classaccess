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
