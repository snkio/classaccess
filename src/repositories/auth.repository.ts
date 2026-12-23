import { db } from "../prisma/db";

export const createUser = async (
  username: string,
  passwordHash: string,
  displayName: string,
) => {
  const created = await db.orm.public.User.select(
    "id",
    "username",
    "displayName",
    "createdAt",
  ).create({
    username,
    passwordHash,
    displayName,
  });

  return created;
};

export const findUserByUsername = async (username: string) => {
  const found = await db.orm.public.User.select(
    "id",
    "username",
    "role",
    "passwordHash",
  )
    .where({ username })
    .first();

  return found;
};

export const findUserById = async (userId: number) => {
  const found = await db.orm.public.User.select(
    "username",
    "displayName",
    "role",
  )
    .where({ id: userId })
    .first();

  return found;
};
