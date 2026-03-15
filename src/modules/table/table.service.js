import Table from "./table.model.js";
import Branch from "../branch/branch.model.js";

export const createTable = async ({ branchId, tableNumber, capacity }) => {
  const branch = await Branch.findById(branchId);
  if (!branch) {
    const err = new Error("Branch not found");
    err.statusCode = 404;
    throw err;
  }

  const existing = await Table.findOne({ tableNumber, branchId });
  if (existing) {
    const err = new Error("Table already exists");
    err.statusCode = 400;
    throw err;
  }

  return Table.create({
    tableNumber,
    branchId,
    capacity,
  });
};

export const getTablesByBranch = async (branchId) => {
  return Table.find({ branchId }).lean().sort({ createdAt: -1 });
};

export const getTableById = async (tableId) => {
  const table = await Table.findById(tableId).lean();
  if (!table) {
    const err = new Error("Table not found");
    err.statusCode = 404;
    throw err;
  }

  return table;
};

export const updateTable = async (tableId, data) => {
  const table = await Table.findByIdAndUpdate(tableId, data, { new: true, runValidators: true });
  if (!table) {
    const err = new Error("Table not found");
    err.statusCode = 404;
    throw err;
  }

  return table;
};
export const deleteTable = async (tableId) => {
  const table = await Table.findByIdAndDelete(tableId);
  if (!table) {
    const err = new Error("Table not found");
    err.statusCode = 404;
    throw err;
  }

  return { message: "Table deleted successfully" };
};
