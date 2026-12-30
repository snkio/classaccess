import { db } from "../prisma/db";

export const checkBookings = async (role: string) => {
  if (role !== "admin") {
    return await db.orm.public.Booking.select(
      "id",
      "title",
      "userId",
      "roomId",
      "startTime",
      "endTime",
    )
      .where({ isCancel: false })
      .all();
  }

  return await db.orm.public.Booking.all();
};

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

export const findBooking = async (id: number, userId: number, role: string) => {
  if (role !== "admin") {
    return await db.orm.public.Booking.select(
      "id",
      "userId",
      "roomId",
      "startTime",
      "endTime",
    )
      .where({ id, userId, isCancel: false })
      .first();
  }

  return await db.orm.public.Booking.where({ id }).first();
};

export const updateBooking = async (id: number, data: object) => {
  return await db.orm.public.Booking.select(
    "id",
    "title",
    "userId",
    "roomId",
    "startTime",
    "endTime",
    "isCancel",
  )
    .where({ id })
    .updateFirst({ ...data });
};

export const bookingDelete = async (id: number) => {
  return await db.orm.public.Booking.where({ id }).deleteFirst();
}
