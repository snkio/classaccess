import { db } from "../prisma/db";

export const getUsersList = async () => {
  return await db.orm.public.User.select(
    "id",
    "username",
    "displayName",
    "role",
    "lastActivity",
    "createdAt",
  ).all();
};
