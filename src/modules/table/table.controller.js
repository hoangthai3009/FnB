import * as tableService from "./table.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

export const createTable = asyncHandler(async (req, res) => {
  const { branchId, tableNumber, capacity } = req.body;

  const table = await tableService.createTable({ branchId, tableNumber, capacity });

  res.status(201).json({
    success: true,
    message: "Table created successfully",
    data: table,
  });
});

export const getTablesByBranch = asyncHandler(async (req, res) => {
  const tables = await tableService.getTablesByBranch(req.params.branchId);

  res.status(200).json({
    success: true,
    message: "Tables retrieved successfully",
    data: tables,
  });
});

export const getTableById = asyncHandler(async (req, res) => {
  const table = await tableService.getTableById(req.params.tableId);

  res.status(200).json({
    success: true,
    message: "Table retrieved successfully",
    data: table,
  });
});

export const updateTable = asyncHandler(async (req, res) => {
  const table = await tableService.updateTable(req.params.tableId, req.body);

  res.status(200).json({
    success: true,
    message: "Table updated successfully",
    data: table,
  });
});

export const deleteTable = asyncHandler(async (req, res) => {
  const result = await tableService.deleteTable(req.params.tableId);

  res.status(200).json({
    success: true,
    message: "Table deleted successfully",
    data: result,
  });
});
