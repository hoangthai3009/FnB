import User from "../user/user.model.js";
import { comparePassword, hashPassword } from "../../utils/hash.js";
import { generateAccessToken, generateRefreshToken } from "../../utils/token.js";
import { buildPayload } from "../../utils/jwtPayload.js";
import jwt from "jsonwebtoken";
import { ENV } from "../../config/env.js";

export const login = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  if (!user.isActive) throw new Error("Account not activated");

  const payload = buildPayload(user);

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  user.refreshToken = refreshToken;
  await user.save();

  return { accessToken, refreshToken };
};

export const logout = async (userId) => {
  const user = await User.findById(userId);

  if (!user) throw new Error("User not found");

  user.refreshToken = null;
  await user.save();

  return { message: "Logged out successfully" };
};

export const getMe = async (userId) => {
  const user = await User.findById(userId).select("-password -refreshToken");

  if (!user) throw new Error("User not found");

  return user;
};

export const refresh = async (refreshToken) => {
  if (!refreshToken) throw new Error("No refresh token");

  let decoded;

  try {
    decoded = jwt.verify(refreshToken, ENV.REFRESH_TOKEN_SECRET);
  } catch {
    throw new Error("Invalid refresh token");
  }

  const user = await User.findById(decoded.userId);

  if (!user || user.refreshToken !== refreshToken) {
    throw new Error("Invalid refresh token");
  }

  if (decoded.tokenVersion !== user.tokenVersion) {
    throw new Error("Token expired");
  }

  const payload = buildPayload(user);

  const newAccessToken = generateAccessToken(payload);
  const newRefreshToken = generateRefreshToken(payload);

  user.refreshToken = newRefreshToken;
  await user.save();

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
};

export const acceptInvite = async (token, password) => {
  const user = await User.findOne({
    inviteToken: token,
    inviteTokenExpire: { $gt: new Date() },
  });

  if (!user) throw new Error("Invalid or expired invite");

  user.password = await hashPassword(password);
  user.isActive = true;
  user.inviteToken = null;
  user.inviteTokenExpire = null;
  user.mustChangePassword = false;
  await user.save();

  return { message: "Account activated successfully" };
};

export const changePassword = async (userId, oldPassword, newPassword, confirmPassword) => {
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  const isMatch = await comparePassword(oldPassword, user.password);
  if (!isMatch) throw new Error("Old password incorrect");

  if (newPassword !== confirmPassword) {
    throw new Error("Passwords do not match");
  }

  user.password = await hashPassword(newPassword);

  user.tokenVersion += 1;

  await user.save();

  return { message: "Password changed successfully" };
};
