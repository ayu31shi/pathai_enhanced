const mongoose = require("mongoose");

const skillEntrySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    level: { type: Number, default: 0 }, // 0-100
    status: { type: String, enum: ["strong", "developing", "gap"], default: "gap" }
  },
  { _id: false }
);

const skillSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    career: { type: String, required: true },
    skills: { type: [skillEntrySchema], default: [] },
    prioritySkill: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Skill", skillSchema);
