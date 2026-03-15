import express from "express";
import * as tableController from "./table.controller.js";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, authorize("SUPER_ADMIN", "BRAND_OWNER", "BRANCH_MANAGER"), tableController.createTable);
router.get("/branch/:branchId", tableController.getTablesByBranch);
router.get("/:tableId", tableController.getTableById);
router.put("/:tableId", authenticate, authorize("SUPER_ADMIN", "BRAND_OWNER", "BRANCH_MANAGER"), tableController.updateTable);
router.delete("/:tableId", authenticate, authorize("SUPER_ADMIN", "BRAND_OWNER", "BRANCH_MANAGER"), tableController.deleteTable);

export default router;
