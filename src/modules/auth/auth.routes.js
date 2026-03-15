import express from "express";
import * as authController from "./auth.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/login", authController.login);
router.post("/logout", authenticate, authController.logout);
router.get("/me", authenticate, authController.me);
router.post("/refresh", authController.refresh);
router.post("/accept-invite", authController.acceptInvite);
router.post("/change-password", authenticate, authController.changePassword);

export default router;
