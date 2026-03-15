import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: {
      type: String,
      default: null,
    },
    role: {
      type: String,
      enum: ["SUPER_ADMIN", "BRAND_OWNER", "BRANCH_MANAGER", "STAFF"],
    },
    brandId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      default: null,
    },
    branchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch",
      default: null,
    },
    refreshToken: String,
    tokenVersion: {
      type: Number,
      default: 0,
    },
    inviteToken: String,
    inviteTokenExpire: Date,
    isActive: {
      type: Boolean,
      default: false,
    },
    lastLogin: Date,
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
