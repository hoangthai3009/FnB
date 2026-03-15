import mongoose from "mongoose";

const tableSchema = new mongoose.Schema(
  {
    branchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch",
      required: true,
    },
    tableNumber: {
      type: Number,
      required: true,
    },
    capacity: {
      type: Number,
      default: 4,
    },
    status: {
      type: String,
      enum: ["AVAILABLE", "OCCUPIED"],
      default: "AVAILABLE",
    },
  },
  { timestamps: true },
);

tableSchema.index({ branchId: 1, tableNumber: 1 }, { unique: true });

export default mongoose.model("Table", tableSchema);
