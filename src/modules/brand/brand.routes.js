import express from "express";
import * as brandController from "./brand.controller.js";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, authorize("SUPER_ADMIN"), brandController.createBrand);
router.get("/", brandController.getBrands);
router.get("/:brandId", brandController.getBrandById);
router.put("/:brandId", authenticate, authorize("SUPER_ADMIN"), brandController.updateBrand);
router.delete("/:brandId", authenticate, authorize("SUPER_ADMIN"), brandController.deleteBrand);

export default router;
