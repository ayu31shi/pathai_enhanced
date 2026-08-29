const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/auth");
const { CAREER_LIST } = require("../utils/careerData");

const router = express.Router();

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    careerGoal: user.careerGoal,
    experienceLevel: user.experienceLevel,
    currentSkills: user.currentSkills,
    dailyStudyHours: user.dailyStudyHours,
    targetTimelineMonths: user.targetTimelineMonths,
    profileCompleted: user.profileCompleted
  };
}

router.get("/careers", (req, res) => {
  res.json({ careers: CAREER_LIST });
});

router.get("/me", auth, async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: "User not found." });
  res.json({ user: publicUser(user) });
});

router.put("/", auth, async (req, res) => {
  try {
    const { name, careerGoal, experienceLevel, currentSkills, dailyStudyHours, targetTimelineMonths } = req.body;

    if (!careerGoal || !CAREER_LIST.includes(careerGoal)) {
      return res.status(400).json({ message: "Please choose a valid career goal." });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        name: name || undefined,
        careerGoal,
        experienceLevel: experienceLevel || "Beginner",
        currentSkills: Array.isArray(currentSkills) ? currentSkills : [],
        dailyStudyHours: Number(dailyStudyHours) || 1,
        targetTimelineMonths: Number(targetTimelineMonths) || 3,
        profileCompleted: true
      },
      { new: true }
    );

    if (!user) return res.status(404).json({ message: "User not found." });
    res.json({ user: publicUser(user) });
  } catch (err) {
    res.status(500).json({ message: "Failed to update profile.", error: err.message });
  }
});

module.exports = router;
