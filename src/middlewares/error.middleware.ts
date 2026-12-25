import { type Request, type Response, type NextFunction } from "express";
import { AppError } from "../utils/AppError";
import { ZodError } from "zod";

export const errorHandler = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error(error);

  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof ZodError) {
    return res.status(400).json({
      message: "Validation failed",
      errors: error.issues.map((err) => ({
        path: err.path,
        message: err.message,
      })),
    });
  }

  if (error instanceof AppError) {
    return res.status(error.httpCode).json({ message: error.message });
  }

  res.status(500).json({ message: "Internal Server Error" });
};
