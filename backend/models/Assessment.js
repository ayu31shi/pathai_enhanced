const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    skill: { type: String, required: true },
    selected: { type: Number, required: true },
    correct: { type: Boolean, required: true }
  },
  { _id: false }
);

const assessmentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    career: { type: String, required: true },
    answers: { type: [answerSchema], default: [] },
    score: { type: Number, required: true } // percentage 0-100
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assessment", assessmentSchema);
