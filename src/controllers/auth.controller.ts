import { type Request, type Response } from "express";
import { registerSchema } from "../schemas/auth.schema";
import * as authService from "../services/auth.service";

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
    res.status(500).json({ message: "Internal Server Error" });
  }
};
