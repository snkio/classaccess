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
