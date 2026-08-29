const express = require("express");
const auth = require("../middleware/auth");
const User = require("../models/User");
const Skill = require("../models/Skill");
const Roadmap = require("../models/Roadmap");
const Assessment = require("../models/Assessment");
const { getCareerData } = require("../utils/careerData");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found." });

    if (!user.careerGoal) {
      return res.json({
        profileCompleted: false,
        message: "Complete your learner profile to see your dashboard."
      });
    }

    const [skillDoc, roadmap, latestAssessment] = await Promise.all([
      Skill.findOne({ user: user._id }),
      Roadmap.findOne({ user: user._id }),
      Assessment.findOne({ user: user._id }).sort({ createdAt: -1 })
    ]);

    const totalSteps = roadmap ? roadmap.steps.length : 0;
    const completedSteps = roadmap ? roadmap.steps.filter((s) => s.completed).length : 0;
    const roadmapProgress = totalSteps ? Math.round((completedSteps / totalSteps) * 100) : 0;

    let nextAction = "Take the skill assessment to get your personalized plan.";
    if (roadmap) {
      const nextStep = roadmap.steps.find((s) => !s.completed);
      if (nextStep) nextAction = `Focus on: ${nextStep.title}`;
      else nextAction = "You've completed your roadmap — pick a new, more advanced career goal!";
    }

    res.json({
      profileCompleted: true,
      name: user.name,
      careerGoal: user.careerGoal,
      experienceLevel: user.experienceLevel,
      dailyStudyHours: user.dailyStudyHours,
      targetTimelineMonths: user.targetTimelineMonths,
      latestAssessmentScore: latestAssessment ? latestAssessment.score : null,
      skills: skillDoc ? skillDoc.skills : [],
      prioritySkill: skillDoc ? skillDoc.prioritySkill : "",
      roadmapProgress,
      completedSteps,
      totalSteps,
      nextAction,
      careerRequiredSkills: getCareerData(user.careerGoal).requiredSkills
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to load dashboard.", error: err.message });
  }
});

module.exports = router;
