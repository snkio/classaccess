import { type Request, type Response, type NextFunction } from "express";
import { findSession } from "../services/session.service";
import { sessionSchema } from "../schemas/auth.schema";
import { findUserById } from "../repositories/auth.repository";

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = sessionSchema.safeParse(req.cookies);

    if (!result.success)
      return res.status(401).json({ message: "Session cookie is missing" });

    const { userId } = await findSession(result.data.session_token);

    const user = await findUserById(userId);

    if (!user) return res.status(401).json({ message: "User not found" });

    res.locals.user = { id: userId, ...user };
    next();
  } catch (error) {
    next(error);
  }
};
