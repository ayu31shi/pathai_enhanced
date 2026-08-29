const express = require("express");
const auth = require("../middleware/auth");
const User = require("../models/User");
const Skill = require("../models/Skill");
const Assessment = require("../models/Assessment");
const { getAssessmentQuestions } = require("../utils/careerData");
const { computeSkillLevels } = require("../utils/skillEngine");

const router = express.Router();

// Questions are sent WITHOUT the answer key.
router.get("/questions", auth, async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user || !user.careerGoal) {
    return res.status(400).json({ message: "Please complete your learner profile first." });
  }

  const questions = getAssessmentQuestions(user.careerGoal).map((q, i) => ({
    index: i,
    question: q.q,
    options: q.options,
    skill: q.skill
  }));

  res.json({ career: user.careerGoal, questions });
});

// body: { answers: [{ index, selected }] }
router.post("/submit", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || !user.careerGoal) {
      return res.status(400).json({ message: "Please complete your learner profile first." });
    }

    const bank = getAssessmentQuestions(user.careerGoal);
    const submitted = Array.isArray(req.body.answers) ? req.body.answers : [];

    const answers = bank.map((q, i) => {
      const found = submitted.find((a) => a.index === i);
      const selected = found ? found.selected : -1;
      return {
        question: q.q,
        skill: q.skill,
        selected,
        correct: selected === q.answer
      };
    });

    const correctCount = answers.filter((a) => a.correct).length;
    const score = Math.round((correctCount / bank.length) * 100);

    const assessment = await Assessment.create({
      user: user._id,
      career: user.careerGoal,
      answers,
      score
    });

    // Recompute skill levels using self-reported skills + this assessment.
    const { skills, prioritySkill } = computeSkillLevels(user.careerGoal, user.currentSkills, answers);

    const skillDoc = await Skill.findOneAndUpdate(
      { user: user._id },
      { user: user._id, career: user.careerGoal, skills, prioritySkill },
      { upsert: true, new: true }
    );

    res.status(201).json({
      score,
      correctCount,
      total: bank.length,
      assessmentId: assessment._id,
      skills: skillDoc.skills,
      prioritySkill: skillDoc.prioritySkill
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to submit assessment.", error: err.message });
  }
});

router.get("/latest", auth, async (req, res) => {
  const latest = await Assessment.findOne({ user: req.userId }).sort({ createdAt: -1 });
  res.json({ assessment: latest });
});

module.exports = router;
