import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  title: { type: String, required: true },
  type: { type: String, enum: ["DSA", "Subject", "Interview"], default: "DSA" },
  status: { type: String, enum: ["pending", "completed"], default: "pending" },
  priority: {
    type: String,
    enum: ["low", "medium", "high"],
    default: "medium",
  },
  deadline: Date,
  estimatedTime: { type: Number, default: 60 },
  actualTime: Number,
  resourceUrl: String,
  completedAt: Date,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Task || mongoose.model("Task", taskSchema);
