import * as brandService from "./brand.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

export const createBrand = asyncHandler(async (req, res) => {
  const { name, phone, email, ownerEmail } = req.body;
  const brand = await brandService.createBrand(name, phone, email, ownerEmail);

  res.status(201).json({
    success: true,
    message: "Brand created successfully",
    data: brand,
  });
});

export const getBrands = asyncHandler(async (req, res) => {
  const brands = await brandService.getBrands();
  res.json({ success: true, message: "Brands retrieved successfully", data: brands });
});

export const getBrandById = asyncHandler(async (req, res) => {
  const brand = await brandService.getBrandById(req.params.brandId);
  res.json({ success: true, message: "Brand retrieved successfully", data: brand });
});

export const updateBrand = asyncHandler(async (req, res) => {
  const brand = await brandService.updateBrand(req.params.brandId, req.body);
  res.json({ success: true, message: "Brand updated successfully", data: brand });
});

export const deleteBrand = asyncHandler(async (req, res) => {
  const result = await brandService.deleteBrand(req.params.brandId);
  res.json({ success: true, message: result.message });
});
