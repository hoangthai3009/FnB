import express from "express";
import * as menuController from "./menu.controller.js";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, authorize("SUPER_ADMIN", "BRAND_OWNER", "BRANCH_MANAGER"), menuController.createMenuItem);
router.get("/brand/:brandId", menuController.getBrandMenu);
router.get("/category/:categoryId", menuController.getMenuItemByCategory);
router.get("/:menuItemId", menuController.getMenuItemById);
router.put("/:menuItemId", authenticate, authorize("SUPER_ADMIN", "BRAND_OWNER", "BRANCH_MANAGER"), menuController.updateMenuItem);
router.delete("/:menuItemId", authenticate, authorize("SUPER_ADMIN", "BRAND_OWNER", "BRANCH_MANAGER"), menuController.deleteMenuItem);

export default router;
