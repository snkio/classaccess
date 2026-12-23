import { type Request, type Response } from "express";
import { loginSchema, registerSchema } from "../schemas/auth.schema";
import * as authService from "../services/auth.service";
import { AppError } from "../utils/AppError";

export const registerController = async (req: Request, res: Response) => {
  const result = registerSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: result.error.issues.map((item) => ({
        path: item.path,
        message: item.message,
      })),
    });
  }

  const { username, password, displayName } = result.data;

  try {
    const user = await authService.registerUser(
      username,
      password,
      displayName,
    );

    return res.status(201).json({
      message: "User created successfuly",
      user,
    });
  } catch (error) {
    console.log("Error:", error);

    if (error instanceof AppError) {
      return res.status(error.httpCode).json({ message: error.message });
    }

    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const loginController = async (req: Request, res: Response) => {
  const result = loginSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: result.error.issues.map((item) => ({
        path: item.path,
        message: item.message,
      })),
    });
  }

  const { username, password } = result.data;

  try {
    const user = await authService.loginUser(username, password);

    res.json({ message: "Successfuly logged in", user });
  } catch (error) {
    console.log("Error:", error);

    if (error instanceof AppError) {
      return res.status(error.httpCode).json({ message: error.message });
    }

    return res.status(500).json({ message: "Internal Server Error" });
  }
};
