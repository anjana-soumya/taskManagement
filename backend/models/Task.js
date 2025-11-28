import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  mood: {
    type: String,
    enum: ["Calm", "Focused", "Energetic", "Relaxed"],
    required: true
  },
  priority: { type: String, enum: ["High", "Medium", "Low"], default: "Medium" },
  deadline: { type: Date },
  completed: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Task", taskSchema);
