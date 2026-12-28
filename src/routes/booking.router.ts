import { Router } from "express";
import {
  bookingsController,
  createBookingController,
} from "../controllers/booking.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

export const bookingRouter: Router = Router();

bookingRouter.get("/", authMiddleware, bookingsController);
bookingRouter.post("/", authMiddleware, createBookingController);
