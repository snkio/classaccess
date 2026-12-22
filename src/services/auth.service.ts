import * as passwordUtil from "../utils/password";
import * as authRepository from "../repositories/auth.repository";

export const registerUser = async (
  username: string,
  password: string,
  displayName: string,
) => {
  const passwordHash = await passwordUtil.hashPassword(password);

  const newUser = await authRepository.createUser(
    username,
    passwordHash,
    displayName,
  );

  return newUser;
};
