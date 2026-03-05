
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  name: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  members: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    role: { type: String, default: "member" }
  }]
}, { timestamps: true });

projectSchema.index({ owner: 1, createdAt: -1 });
module.exports = mongoose.model("Project", projectSchema);
