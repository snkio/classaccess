import * as bookingRepository from "../repositories/booking.repository";
import { AppError } from "../utils/AppError";
import { findRoomById } from "./room.service";

interface BookingUpdate {
  title?: string | undefined;
  roomId?: number | undefined;
  startTime?: Date | undefined;
  endTime?: Date | undefined;
}

interface UserInfo {
  id: number;
  role: string;
}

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

export const findBookingById = async (
  id: number,
  userId: number,
  role: string,
) => {
  return await bookingRepository.findBooking(id, userId, role);
};

export const bookingUpdate = async (
  id: number,
  user: UserInfo,
  data: BookingUpdate,
) => {
  const isBooking = await findBookingById(id, user.id, user.role);

  if (!isBooking) {
    throw new AppError("Booking not found", 404);
  }

  const roomId = data?.roomId !== undefined ? data.roomId : isBooking.roomId;
  const startTime =
    data?.startTime !== undefined ? data.startTime : isBooking.startTime;
  const endTime =
    data?.endTime !== undefined ? data.endTime : isBooking.endTime;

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

  const update = bookingRepository.updateBooking(id, data);

  return update;
};

export const deleteBooking = async (id: number) => {
  const booking = await bookingRepository.bookingDelete(id);

  if (!booking) throw new AppError("Booking not found", 404);
}
