import jwt from "jsonwebtoken";
import { ENV } from "../config/env.js";

export const generateAccessToken = (payload) =>
  jwt.sign(payload, ENV.ACCESS_TOKEN_SECRET, { expiresIn: "15m" });

export const generateRefreshToken = (payload) =>
  jwt.sign(payload, ENV.REFRESH_TOKEN_SECRET, { expiresIn: "7d" });
