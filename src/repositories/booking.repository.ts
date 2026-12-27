import { db } from "../prisma/db";

export const createBooking = async (
  title: string,
  userId: number,
  roomId: number,
  startTime: Date,
  endTime: Date,
) => {
  const created = await db.orm.public.Booking.select(
    "id",
    "userId",
    "roomId",
    "startTime",
    "endTime",
  ).create({ title, userId, roomId, startTime, endTime });

  return created;
};
