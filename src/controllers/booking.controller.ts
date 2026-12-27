import { type Request, type Response, type NextFunction } from "express";
import * as bookingSchema from "../schemas/booking.schema";
import * as bookingService from "../services/booking.service";

export const createBookingController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const result = bookingSchema.createBookingSchema.parse(req.body);

  const { title, roomId, startTime, endTime } = result;

  try {
    const booking = await bookingService.bookingCreate(
      title,
      res.locals.user.id,
      roomId,
      startTime,
      endTime,
    );

    res.json({ booking });
  } catch (error) {
    next(error);
  }
};
