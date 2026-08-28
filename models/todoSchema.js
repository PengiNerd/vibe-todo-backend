import mongoose from "mongoose";

export const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    dueAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);
