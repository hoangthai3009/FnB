import express from "express";
import * as userController from "./user.controller.js";
import { authenticate, authorize } from "../../middleware/auth.js";

const router = express.Router();

router.post("/", authenticate, authorize("BRAND_OWNER", "BRANCH_MANAGER"), userController.createUser);

router.get("/", authenticate, userController.getUsers);

router.get("/:id", authenticate, userController.getUserById);

router.put("/:id", authenticate, userController.updateUser);

router.delete("/:id", authenticate, userController.deactivateUser);

export default router;
