import jwt from "jsonwebtoken";
import User from "../modules/user/user.model.js";
import { ENV } from "../config/env.js";

export const authenticate = async (req, res, next) => {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(token, ENV.ACCESS_TOKEN_SECRET);

    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    if (decoded.tokenVersion !== user.tokenVersion) {
      return res.status(401).json({ message: "Token expired" });
    }

    req.user = decoded;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          message: "Authentication required",
        });
      }

      if (!roles.includes(req.user.role)) {
        return res.status(403).json({
          message: "Forbidden: insufficient permission",
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        message: "Authorization error",
      });
    }
  };
};
