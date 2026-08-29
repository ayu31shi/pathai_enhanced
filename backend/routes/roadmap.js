const express = require("express");
const auth = require("../middleware/auth");
const User = require("../models/User");
const Skill = require("../models/Skill");
const Roadmap = require("../models/Roadmap");
const { getCareerData, getRequiredSkills } = require("../utils/careerData");
const { computeSkillLevels } = require("../utils/skillEngine");

const router = express.Router();

function buildSteps(career, skills) {
  const careerData = getCareerData(career);
  const order = getRequiredSkills(career);

  return order.map((skillName, i) => {
    const skillInfo = skills.find((s) => s.name === skillName);
    const resource = careerData.resources.find((r) => r.skill === skillName);
    const task = careerData.practiceTasks.find((t) => t.skill === skillName);

    const description = resource
      ? `Learn: ${resource.title}${task ? ` — then practice with "${task.title}".` : ""}`
      : "Build and practice this skill.";

    return {
      order: i,
      skill: skillName,
      title: skillName,
      description,
      // A skill you're already strong in starts pre-checked.
      completed: skillInfo ? skillInfo.status === "strong" : false
    };
  });
}

async function getOrCreateRoadmap(user) {
  let roadmap = await Roadmap.findOne({ user: user._id });
  if (roadmap && roadmap.career === user.careerGoal) return roadmap;

  let skillDoc = await Skill.findOne({ user: user._id });
  if (!skillDoc) {
    const { skills, prioritySkill } = computeSkillLevels(user.careerGoal, user.currentSkills, null);
    skillDoc = await Skill.create({ user: user._id, career: user.careerGoal, skills, prioritySkill });
  }

  const steps = buildSteps(user.careerGoal, skillDoc.skills);

  if (roadmap) {
    roadmap.career = user.careerGoal;
    roadmap.steps = steps;
    await roadmap.save();
  } else {
    roadmap = await Roadmap.create({ user: user._id, career: user.careerGoal, steps });
  }
  return roadmap;
}

router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || !user.careerGoal) {
      return res.status(400).json({ message: "Please complete your learner profile first." });
    }
    const roadmap = await getOrCreateRoadmap(user);
    res.json({ roadmap });
  } catch (err) {
    res.status(500).json({ message: "Failed to load roadmap.", error: err.message });
  }
});

// Re-syncs the roadmap with the latest skill/assessment data.
// Keeps completed status for skills that already existed.
router.post("/refresh", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || !user.careerGoal) {
      return res.status(400).json({ message: "Please complete your learner profile first." });
    }
    const skillDoc = await Skill.findOne({ user: user._id });
    if (!skillDoc) return res.status(400).json({ message: "Complete the assessment first." });

    let roadmap = await Roadmap.findOne({ user: user._id });
    const freshSteps = buildSteps(user.careerGoal, skillDoc.skills);

    if (roadmap) {
      const previouslyCompleted = new Set(roadmap.steps.filter((s) => s.completed).map((s) => s.skill));
      roadmap.career = user.careerGoal;
      roadmap.steps = freshSteps.map((s) => ({ ...s, completed: s.completed || previouslyCompleted.has(s.skill) }));
      await roadmap.save();
    } else {
      roadmap = await Roadmap.create({ user: user._id, career: user.careerGoal, steps: freshSteps });
    }

    res.json({ roadmap });
  } catch (err) {
    res.status(500).json({ message: "Failed to refresh roadmap.", error: err.message });
  }
});

router.patch("/:order/toggle", auth, async (req, res) => {
  try {
    const order = Number(req.params.order);
    const roadmap = await Roadmap.findOne({ user: req.userId });
    if (!roadmap) return res.status(404).json({ message: "Roadmap not found." });

    const step = roadmap.steps.find((s) => s.order === order);
    if (!step) return res.status(404).json({ message: "Roadmap step not found." });

    step.completed = !step.completed;
    await roadmap.save();

    res.json({ roadmap });
  } catch (err) {
    res.status(500).json({ message: "Failed to update roadmap step.", error: err.message });
  }
});

module.exports = router;
