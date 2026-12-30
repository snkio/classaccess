import { type Request, type Response, type NextFunction } from "express";
import * as bookingSchema from "../schemas/booking.schema";
import * as bookingService from "../services/booking.service";

export const bookingsController = async (req: Request, res: Response) => {
  const bookings = await bookingService.bookingsList(res.locals.user.role);

  return res.json({ bookings });
};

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

export const updateBookingController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { id } = bookingSchema.bookingQuerySchema.parse(req.params);

  const result = bookingSchema.updateBookingSchema.parse(req.body);

  try {
    const booking = await bookingService.bookingUpdate(
      id,
      res.locals.user,
      result,
    );

    return res.json({ message: "Booking successfully updated", booking });
  } catch (error) {
    next(error);
  }
};


export const deleteBookingController = async (req: Request, res: Response, next: NextFunction) => {
  if (res.locals.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  const { id } = bookingSchema.bookingQuerySchema.parse(req.params);

  try {
    await bookingService.deleteBooking(id);

    return res.json({
      "message": "Booking successfully deleted",
    })
  } catch (error) {
    next(error);
  }
}
