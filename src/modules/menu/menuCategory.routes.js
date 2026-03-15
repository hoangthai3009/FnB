import express from "express";
import * as menuController from "./menu.controller.js";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, authorize("SUPER_ADMIN", "BRAND_OWNER", "BRANCH_MANAGER"), menuController.createCategory);
router.get("/brand/:brandId", menuController.getCategoriesByBrand);
router.get("/:categoryId", menuController.getCategoryById);
router.put("/:categoryId", authenticate, authorize("SUPER_ADMIN", "BRAND_OWNER", "BRANCH_MANAGER"), menuController.updateCategory);
router.delete("/:categoryId", authenticate, authorize("SUPER_ADMIN", "BRAND_OWNER", "BRANCH_MANAGER"), menuController.deleteCategory);

export default router;
