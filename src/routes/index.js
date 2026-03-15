import express from "express";

import authRoutes from "../modules/auth/auth.routes.js";
import brandRoutes from "../modules/brand/brand.routes.js";
import branchRoutes from "../modules/branch/branch.routes.js";
import menuCategoryRoutes from "../modules/menu/menuCategory.routes.js";
import menuItemRoutes from "../modules/menu/menuItem.routes.js";
import tableRoutes from "../modules/table/table.routes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/brands", brandRoutes);
router.use("/branches", branchRoutes);
router.use("/menu-categories", menuCategoryRoutes);
router.use("/menu-items", menuItemRoutes);
router.use("/tables", tableRoutes);

export default router;
