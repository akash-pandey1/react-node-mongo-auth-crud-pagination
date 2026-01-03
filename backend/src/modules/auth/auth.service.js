import { User } from "../user/user.model.js";
import { hashPassword, comparePassword } from "../../utils/hash.js";
import { signToken } from "../../utils/jwt.js";

export const register = async (data) => {
  data.password = await hashPassword(data.password);
  const user = (await User.create(data)).toObject();
  delete user.password;
  return user;
};

export const login = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid credentials");

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");
  const token = signToken({ id: user._id });
  const userObj = user.toObject();
  delete userObj.password;

  return { token, user: userObj };
};
