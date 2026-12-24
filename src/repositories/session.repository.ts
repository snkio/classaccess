import { db } from "../prisma/db";

export const createNewSession = async (
  userId: number,
  tokenHash: string,
  expiresAt: Date,
) => {
  await db.orm.public.Session.create({
    userId,
    tokenHash,
    expiresAt,
  });
};

export const findSessionByHash = async (tokenHash: string) => {
  const found = await db.orm.public.Session.where({
    tokenHash,
  }).first();

  return found;
};

export const deleteSessionByHash = async (tokenHash: string) => {
  await db.orm.public.Session.where({
    tokenHash,
  }).deleteFirst();
};

export const deleteSessionsWithExclude = async (
  userId: number,
  tokenHash: string,
) => {
  await db.orm.public.Session.where({ userId })
    .where((s) => s.tokenHash.neq(tokenHash))
    .deleteAll();
};
