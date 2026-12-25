import * as userRepository from "../repositories/user.repository";

export const usersList = async () => {
  return await userRepository.getUsersList();
};
