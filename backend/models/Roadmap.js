const mongoose = require("mongoose");

const stepSchema = new mongoose.Schema(
  {
    order: { type: Number, required: true },
    skill: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    completed: { type: Boolean, default: false }
  },
  { _id: false }
);

const roadmapSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    career: { type: String, required: true },
    steps: { type: [stepSchema], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Roadmap", roadmapSchema);
