const express = require("express");
const auth = require("../middleware/auth");
const User = require("../models/User");
const Skill = require("../models/Skill");
const { computeSkillLevels } = require("../utils/skillEngine");

const router = express.Router();

// Returns strong / developing / gap skills + the priority skill to learn next.
// If no assessment has been taken yet, falls back to self-reported skills only.
router.get("/gap-analysis", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || !user.careerGoal) {
      return res.status(400).json({ message: "Please complete your learner profile first." });
    }

    let skillDoc = await Skill.findOne({ user: user._id });

    if (!skillDoc) {
      const { skills, prioritySkill } = computeSkillLevels(user.careerGoal, user.currentSkills, null);
      skillDoc = await Skill.create({ user: user._id, career: user.careerGoal, skills, prioritySkill });
    }

    const strong = skillDoc.skills.filter((s) => s.status === "strong");
    const developing = skillDoc.skills.filter((s) => s.status === "developing");
    const gaps = skillDoc.skills.filter((s) => s.status === "gap");

    res.json({
      career: skillDoc.career,
      skills: skillDoc.skills,
      strong,
      developing,
      gaps,
      prioritySkill: skillDoc.prioritySkill
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to load skill analysis.", error: err.message });
  }
});

module.exports = router;
