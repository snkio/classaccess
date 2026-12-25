import { type Request, type Response, type NextFunction } from "express";
import {
  changePasswordSchema,
  loginSchema,
  registerSchema,
} from "../schemas/auth.schema";
import * as authService from "../services/auth.service";
import * as sessionService from "../services/session.service";
import { SESSION_NAME, SESSION_OPTIONS } from "../config/cookie";

export const registerController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const result = registerSchema.parse(req.body);

  const { username, password, displayName } = result;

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
    next(error);
  }
};

export const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const result = loginSchema.parse(req.body);

  const { username, password } = result;

  try {
    const user = await authService.loginUser(username, password);

    const session = await sessionService.createSessionToken(user.id);

    res.cookie(SESSION_NAME, session.rawToken, {
      ...SESSION_OPTIONS,
      expires: session.expiresDate,
    });

    res.json({ message: "Successfuly logged in", user });
  } catch (error) {
    next(error);
  }
};

export const logoutController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.cookies[SESSION_NAME];

    await sessionService.deleteSession(token);

    res.clearCookie(SESSION_NAME, SESSION_OPTIONS);

    return res.json({
      message: "You was logout successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const changePasswordController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const result = changePasswordSchema.parse(req.body);

  const { oldPassword, newPassword } = result;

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
    next(error);
  }
};
