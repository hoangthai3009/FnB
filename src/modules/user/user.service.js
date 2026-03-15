import User from "./user.model.js";
import crypto from "crypto";

export const createUser = async ({ name, email, role, brandId, branchId }) => {
  const existUser = await User.findOne({ email });
  if (existUser) throw new Error("Email already exists");

  const inviteToken = crypto.randomBytes(32).toString("hex");

  const user = await User.create({
    name,
    email,
    role,
    brandId,
    branchId,
    inviteToken,
    inviteTokenExpire: Date.now() + 24 * 60 * 60 * 1000,
    isActive: false,
  });

  return {
    message: "User created successfully",
    inviteToken,
    user,
  };
};

export const getUsers = async (filter = {}) => {
  const users = await User.find(filter).select("-password -refreshToken");

  return users;
};

export const getUserById = async (id) => {
  const user = await User.findById(id).select("-password -refreshToken");

  if (!user) throw new Error("User not found");

  return user;
};

export const updateUser = async (id, data) => {
  const user = await User.findById(id);

  if (!user) throw new Error("User not found");

  Object.assign(user, data);

  await user.save();

  return {
    message: "User updated successfully",
    user,
  };
};

export const deactivateUser = async (id) => {
  const user = await User.findById(id);

  if (!user) throw new Error("User not found");

  user.isActive = false;

  await user.save();

  return { message: "User deactivated successfully" };
};
