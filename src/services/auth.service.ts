import * as passwordUtil from "../utils/password";
import * as authRepository from "../repositories/auth.repository";
import { AppError } from "../utils/AppError";
import { ToStringOptions } from "temporal-polyfill/fns/Duration";

export const registerUser = async (
  username: string,
  password: string,
  displayName: string,
) => {
  const userExists = await authRepository.findUserByUsername(username);

  if (userExists) throw new AppError("Username is already taken", 409);

  const passwordHash = await passwordUtil.hashPassword(password);

  const newUser = await authRepository.createUser(
    username,
    passwordHash,
    displayName,
  );

  return newUser;
};

export const loginUser = async (username: string, password: string) => {
  const user = await authRepository.findUserByUsername(username);

  if (!user) throw new AppError("Wrong username or password", 401);

  const isPasswordValid = await passwordUtil.verifyPassword(
    password,
    user.passwordHash,
  );

  if (!isPasswordValid) throw new AppError("Wrong username or password", 401);

  return { id: user.id, username: user.username, role: user.role };
};

export const changeUserPassword = async (
  userId: number,
  oldPassword: string,
  newPassword: string,
) => {
  const user = await authRepository.findUserByIdWithPassword(userId);

  if (!user) throw new AppError("User not found", 404);

  const isPasswordValid = await passwordUtil.verifyPassword(
    oldPassword,
    user?.passwordHash,
  );

  if (!isPasswordValid) throw new AppError("Invalid current password", 400);

  if (oldPassword === newPassword)
    throw new AppError("New password must be diffrent from the old one", 400);

  const newPasswordHash = await passwordUtil.hashPassword(newPassword);

  await authRepository.changePasswordById(user.id, newPasswordHash);

  return { id: user.id, username: user.username };
};
