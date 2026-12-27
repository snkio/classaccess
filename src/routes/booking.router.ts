import { Router } from "express";
import { createBookingController } from "../controllers/booking.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

export const bookingRouter: Router = Router();

bookingRouter.post("/", authMiddleware, createBookingController);
