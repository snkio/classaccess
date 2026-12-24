import { type Request, type Response } from "express";
import * as userService from "../services/user.service";

export const usersController = async (req: Request, res: Response) => {
  try {
    if (res.locals.user.role !== "admin") {
      return res.status(403).json({ message: "Admin access required" });
    }

    const users = await userService.usersList();

    return res.json({ users });
  } catch (error) {
    console.error("Error:", error);
  }
};

export const meController = (req: Request, res: Response) => {
  return res.json({ user: res.locals.user });
};

export const getUserController = (req: Request, res: Response) => {};
