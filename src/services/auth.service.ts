import * as passwordUtil from "../utils/password";
import * as authRepository from "../repositories/auth.repository";
import { AppError } from "../utils/AppError";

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
