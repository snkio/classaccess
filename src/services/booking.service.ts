import * as bookingRepository from "../repositories/booking.repository";
import { AppError } from "../utils/AppError";
import { findRoomById } from "./room.service";

export const bookingsList = async (role: string) => {
  const list = await bookingRepository.checkBookings(role);

  return list;
};

export const bookingCreate = async (
  title: string,
  userId: number,
  roomId: number,
  startTime: Date,
  endTime: Date,
) => {
  const now = new Date();

  if (startTime <= now) {
    throw new AppError("Start time must be in the future not in the past", 400);
  }

  if (startTime >= endTime) {
    throw new AppError("Start time must be earlier than end time", 400);
  }

  await findRoomById(roomId);

  const conflict = await bookingRepository.checkBookingConflicts(
    roomId,
    startTime,
    endTime,
  );

  if (conflict) throw new AppError("Room already booked on this time", 409);

  const create = await bookingRepository.createBooking(
    title,
    userId,
    roomId,
    startTime,
    endTime,
  );

  return create;
};
