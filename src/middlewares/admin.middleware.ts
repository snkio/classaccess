import { type Request, type Response, type NextFunction } from "express";

export const adminRequire = (req: Request, res: Response, next: NextFunction) => {
  if (res.locals.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  next()
}
