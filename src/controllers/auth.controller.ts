import { type Request, type Response } from "express";
import {
  changePasswordSchema,
  loginSchema,
  registerSchema,
} from "../schemas/auth.schema";
import * as authService from "../services/auth.service";
import * as sessionService from "../services/session.service";
import { AppError } from "../utils/AppError";
import { SESSION_NAME, SESSION_OPTIONS } from "../config/cookie";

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

    const session = await sessionService.createSessionToken(user.id);

    res.cookie(SESSION_NAME, session.rawToken, {
      ...SESSION_OPTIONS,
      expires: session.expiresDate,
    });

    return res.status(201).json({
      message: "User created successfully",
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

    const session = await sessionService.createSessionToken(user.id);

    res.cookie(SESSION_NAME, session.rawToken, {
      ...SESSION_OPTIONS,
      expires: session.expiresDate,
    });

    res.json({ message: "Successfuly logged in", user });
  } catch (error) {
    console.log("Error:", error);

    if (error instanceof AppError) {
      return res.status(error.httpCode).json({ message: error.message });
    }

    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const logoutController = async (req: Request, res: Response) => {
  try {
    const token = req.cookies[SESSION_NAME];

    await sessionService.deleteSession(token);

    res.clearCookie(SESSION_NAME, SESSION_OPTIONS);

    return res.json({
      message: "You was logout successfully",
    });
  } catch (error) {
    if (error instanceof AppError) {
      return res.status(error.httpCode).json({ message: error.message });
    }

    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const changePasswordController = async (req: Request, res: Response) => {
  const result = changePasswordSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: result.error.issues.map((item) => ({
        path: item.path,
        message: item.message,
      })),
    });
  }

  const { oldPassword, newPassword } = result.data;

  try {
    const token = req.cookies[SESSION_NAME];

    const userChanges = await authService.changeUserPassword(
      res.locals.user.id,
      oldPassword,
      newPassword,
    );

    await sessionService.deleteAllSessions(res.locals.user.id, token);

    return res.json({
      message: "Password was successfully changed",
      user: userChanges,
    });
  } catch (error) {
    if (error instanceof AppError) {
      return res.status(error.httpCode).json({ message: error.message });
    }

    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
