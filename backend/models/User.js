const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },

    // Learner profile (filled in after signup)
    careerGoal: { type: String, default: "" },
    experienceLevel: { type: String, enum: ["Beginner", "Intermediate", "Advanced", ""], default: "" },
    currentSkills: { type: [String], default: [] },
    dailyStudyHours: { type: Number, default: 1 },
    targetTimelineMonths: { type: Number, default: 3 },

    profileCompleted: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
