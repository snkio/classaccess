import crypto from "node:crypto";
import * as sessionRepository from "../repositories/session.repository";
import { AppError } from "../utils/AppError";

const EXPIRES_TIME = 14 * 24 * 60 * 60 * 1000;

const createHash = (rawToken: string) => {
  return crypto.createHash("sha-256").update(rawToken).digest("hex");
};

export const createSessionToken = async (userId: number) => {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const hashToken = createHash(rawToken);
  const expiresDate = new Date(Date.now() + EXPIRES_TIME);

  await sessionRepository.createNewSession(userId, hashToken, expiresDate);

  return { rawToken, expiresDate };
};

export const findSession = async (rawToken: string) => {
  const tokenHash = createHash(rawToken);
  const session = await sessionRepository.findSessionByHash(tokenHash);

  if (!session) throw new AppError("Invalid or expired session", 401);

  if (session.expiresAt <= new Date()) {
    await sessionRepository.deleteSessionByHash(tokenHash);
    throw new AppError("Session expired", 401);
  }

  return session;
};

export const deleteSession = async (rawToken: string) => {
  const tokenHash = createHash(rawToken);
  return await sessionRepository.deleteSessionByHash(tokenHash);
};

export const deleteAllSessions = async (userId: number, rawToken: string) => {
  const tokenHash = createHash(rawToken);
  return await sessionRepository.deleteSessionsWithExclude(userId, tokenHash);
};
