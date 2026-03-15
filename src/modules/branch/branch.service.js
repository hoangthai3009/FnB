import Branch from "./branch.model.js";
import User from "../user/user.model.js";
import Brand from "../brand/brand.model.js";
import crypto from "crypto";
import mongoose from "mongoose";

export const createBranch = async (name, address, brandId, phone, managerEmail) => {
  const brand = await Brand.findById(brandId);
  if (!brand) {
    const err = new Error("Brand not found");
    err.statusCode = 404;
    throw err;
  }

  const existingBranch = await Branch.findOne({ name, brandId });
  if (existingBranch) {
    const err = new Error("Branch already exists");
    err.statusCode = 400;
    throw err;
  }

  const existingUser = await User.findOne({ email: managerEmail });
  if (existingUser) {
    const err = new Error("Manager email already exists");
    err.statusCode = 400;
    throw err;
  }

  const branch = await Branch.create({
    name,
    address,
    phone,
    brandId,
  });

  const inviteToken = crypto.randomBytes(32).toString("hex");
  const inviteExpire = new Date(Date.now() + 24 * 60 * 60 * 1000);

  const manager = await User.create({
    name: `${name} Manager`,
    email: managerEmail,
    role: "BRANCH_MANAGER",
    brandId,
    branchId: branch._id,
    inviteToken,
    inviteTokenExpire: inviteExpire,
    isActive: false,
  });

  branch.managerId = manager._id;
  await branch.save();

  return {
    branch,
    inviteLink: `http://localhost:5000/accept-invite?token=${inviteToken}`,
  };
};

export const getBranchesByBrand = async (brandId) => {
  const branches = await Branch.find({ brandId }).populate("managerId", "name email").sort({ createdAt: -1 });
  return branches;
};

export const getBranchById = async (branchId) => {
  const branch = await Branch.findById(branchId).populate("managerId", "name email");
  if (!branch) {
    const err = new Error("Branch not found");
    err.statusCode = 404;
    throw err;
  }
  return branch;
};

export const updateBranch = async (branchId, data) => {
  const branch = await Branch.findByIdAndUpdate(branchId, data, { new: true });
  if (!branch) {
    const err = new Error("Branch not found");
    err.statusCode = 404;
    throw err;
  }
  return branch;
};

export const deleteBranch = async (branchId) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const branch = await Branch.findByIdAndDelete(branchId, { session });
    if (!branch) {
      const err = new Error("Branch not found");
      err.statusCode = 404;
      throw err;
    }

    await User.deleteMany({ branchId }, { session });

    await session.commitTransaction();
    session.endSession();

    return { message: "Branch deleted successfully" };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};
