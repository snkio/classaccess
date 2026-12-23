import { type CookieOptions } from "express";

export const SESSION_NAME = "session_token";

export const SESSION_OPTIONS: CookieOptions = {
  path: "/",
  httpOnly: true,
  sameSite: "lax",
};
