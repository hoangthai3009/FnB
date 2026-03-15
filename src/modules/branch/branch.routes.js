import express from "express";
import * as branchController from "./branch.controller.js";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, authorize("SUPER_ADMIN", "BRAND_OWNER"), branchController.createBranch);
router.get("/brand/:brandId", branchController.getBranchesByBrand);
router.get("/:branchId", branchController.getBranchById);
router.put("/:branchId", authenticate, authorize("SUPER_ADMIN"), branchController.updateBranch);
router.delete("/:branchId", authenticate, authorize("SUPER_ADMIN"), branchController.deleteBranch);

export default router;
