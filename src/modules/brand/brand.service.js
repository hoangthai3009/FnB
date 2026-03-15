import Brand from "./brand.model.js";
import Branch from "../branch/branch.model.js";
import User from "../user/user.model.js";
import crypto from "crypto";
import mongoose from "mongoose";

export const createBrand = async (name, phone, email, ownerEmail) => {
  const existingBrand = await Brand.findOne({ name });
  if (existingBrand) {
    const err = new Error("Brand already exists");
    err.statusCode = 400;
    throw err;
  }

  const brand = await Brand.create({ name, phone, email });

  const inviteToken = crypto.randomBytes(32).toString("hex");
  const inviteExpire = new Date(Date.now() + 24 * 60 * 60 * 1000);

  const owner = await User.create({
    name: `${name} Owner`,
    email: ownerEmail,
    role: "BRAND_OWNER",
    brandId: brand._id,
    inviteToken,
    inviteTokenExpire: inviteExpire,
    isActive: false,
  });

  brand.ownerId = owner._id;
  await brand.save();

  return {
    brand,
    inviteLink: `http://localhost:5000/accept-invite?token=${inviteToken}`,
  };
};

export const getBrands = async () => {
  return Brand.find().populate("ownerId", "name email").sort({ createdAt: -1 });
};

export const getBrandById = async (brandId) => {
  const brand = await Brand.findById(brandId).populate("ownerId", "name email");
  if (!brand) {
    const err = new Error("Brand not found");
    err.statusCode = 404;
    throw err;
  }
  return brand;
};

export const updateBrand = async (brandId, data) => {
  const brand = await Brand.findByIdAndUpdate(brandId, data, { new: true });
  if (!brand) {
    const err = new Error("Brand not found");
    err.statusCode = 404;
    throw err;
  }
  return brand;
};

export const deleteBrand = async (brandId) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const brand = await Brand.findByIdAndDelete(brandId, { session });
    if (!brand) {
      const err = new Error("Brand not found");
      err.statusCode = 404;
      throw err;
    }

    await Branch.deleteMany({ brandId }, { session });
    await User.deleteMany({ brandId }, { session });

    await session.commitTransaction();
    session.endSession();

    return { message: "Brand deleted successfully" };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};
