import { type Request, type Response, type NextFunction } from "express";
import * as userService from "../services/user.service";

export const usersController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const users = await userService.usersList();

    return res.json({ users });
  } catch (error) {
    next(error);
  }
};

export const meController = (req: Request, res: Response) => {
  return res.json({ user: res.locals.user });
};
