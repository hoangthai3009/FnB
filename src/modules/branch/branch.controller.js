import * as branchService from "./branch.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

export const createBranch = asyncHandler(async (req, res) => {
  const { name, address, brandId, phone, managerEmail } = req.body;
  const branch = await branchService.createBranch(name, address, brandId, phone, managerEmail);

  res.status(201).json({
    success: true,
    message: "Branch created successfully",
    data: branch,
  });
});

export const getBranchesByBrand = asyncHandler(async (req, res) => {
  const branches = await branchService.getBranchesByBrand(req.params.brandId);
  res.json({ success: true, message: "Branches retrieved successfully", data: branches });
});

export const getBranchById = asyncHandler(async (req, res) => {
  const branch = await branchService.getBranchById(req.params.branchId);
  res.json({ success: true, message: "Branch retrieved successfully", data: branch });
});

export const updateBranch = asyncHandler(async (req, res) => {
  const branch = await branchService.updateBranch(req.params.branchId, req.body);
  res.json({ success: true, message: "Branch updated successfully", data: branch });
});

export const deleteBranch = asyncHandler(async (req, res) => {
  const result = await branchService.deleteBranch(req.params.branchId);
  res.json({ success: true, message: result.message });
});
