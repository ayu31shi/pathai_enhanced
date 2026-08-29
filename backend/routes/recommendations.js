const express = require("express");
const auth = require("../middleware/auth");
const User = require("../models/User");
const Skill = require("../models/Skill");
const { getCareerData } = require("../utils/careerData");
const { generateWithGemini } = require("../utils/gemini");

const router = express.Router();

function fallbackReason(skillName, status, career) {
  if (status === "gap") {
    return `This is one of your biggest skill gaps for becoming a ${career}, so building it now unlocks the most progress.`;
  }
  if (status === "developing") {
    return `You already have some ${skillName} knowledge — this resource helps turn it into a strong, job-ready skill for ${career}.`;
  }
  return `Even though ${skillName} is already a strength, this keeps it sharp on your path to ${career}.`;
}

router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || !user.careerGoal) {
      return res.status(400).json({ message: "Please complete your learner profile first." });
    }

    const skillDoc = await Skill.findOne({ user: user._id });
    const career = user.careerGoal;
    const careerData = getCareerData(career);

    // Focus on the skills that need the most work (gap, then developing),
    // capped at 3 so the list stays small and relevant.
    let targetSkills = [];
    if (skillDoc && skillDoc.skills.length) {
      const gaps = skillDoc.skills.filter((s) => s.status === "gap");
      const developing = skillDoc.skills.filter((s) => s.status === "developing");
      targetSkills = [...gaps, ...developing].slice(0, 3);
      if (targetSkills.length === 0) targetSkills = skillDoc.skills.slice(0, 2); // all strong: light refresh
    } else {
      targetSkills = careerData.requiredSkills.slice(0, 3).map((name) => ({ name, status: "gap" }));
    }

    const items = [];
    for (const skill of targetSkills) {
      const course = careerData.resources.find((r) => r.skill === skill.name);
      const task = careerData.practiceTasks.find((t) => t.skill === skill.name);
      const project = careerData.projects.find((p) => p.skill === skill.name);

      const prompt = `In one short encouraging sentence (max 30 words), explain to a learner why studying "${skill.name}" is recommended next on their path to becoming a ${career}. Their current status in this skill is "${skill.status}".`;
      const reason = await generateWithGemini(prompt, fallbackReason(skill.name, skill.status, career));

      if (course) items.push({ skill: skill.name, category: "course", title: course.title, url: course.url, reason });
      if (task) items.push({ skill: skill.name, category: "practice", title: task.title, reason });
      if (project) items.push({ skill: skill.name, category: "project", title: project.title, reason });
    }

    res.json({ career, recommendations: items });
  } catch (err) {
    res.status(500).json({ message: "Failed to load recommendations.", error: err.message });
  }
});

module.exports = router;
