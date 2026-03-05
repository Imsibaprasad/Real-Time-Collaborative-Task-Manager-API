
const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  text: String
}, { timestamps: true });

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  project: { type: mongoose.Schema.Types.ObjectId, ref: "Project", index: true },
  status: { type: String, enum: ["todo","in-progress","done"], default: "todo" },
  assignees: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  comments: [commentSchema]
}, { timestamps: true });

taskSchema.index({ project: 1, status: 1, updatedAt: -1 });
taskSchema.index({ project: 1, createdAt: -1 });
taskSchema.index({ title: "text", description: "text", "comments.text": "text" });

module.exports = mongoose.model("Task", taskSchema);
