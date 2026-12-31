import { Router } from "express";
import {
  bookingsController,
  createBookingController,
  updateBookingController,
  deleteBookingController
} from "../controllers/booking.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { adminRequire } from "../middlewares/admin.middleware";

export const bookingRouter: Router = Router();

bookingRouter.get("/", authMiddleware, bookingsController);
bookingRouter.post("/", authMiddleware, createBookingController);
bookingRouter.patch("/:id", authMiddleware, updateBookingController);
bookingRouter.delete("/:id", authMiddleware, adminRequire, deleteBookingController)
