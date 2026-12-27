import { db } from "../prisma/db";

export const checkBookingConflicts = async (
  roomId: number,
  startTime: Date,
  endTime: Date,
) => {
  return db.orm.public.Booking.where({
    roomId,
    startTime,
    endTime,
    isCancel: false,
  }).first();
};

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
