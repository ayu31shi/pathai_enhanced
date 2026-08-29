const { getRequiredSkills } = require("./careerData");

function normalize(s) {
  return (s || "").toLowerCase().trim();
}

// A required skill counts as "already known" if it fuzzy-matches something
// the learner typed into their profile's currentSkills list.
function selfReportedLevel(skillName, currentSkills) {
  const target = normalize(skillName);
  const hit = (currentSkills || []).some((s) => {
    const cs = normalize(s);
    return cs === target || target.includes(cs) || cs.includes(target);
  });
  return hit ? 60 : 20;
}

function statusFor(level) {
  if (level >= 70) return "strong";
  if (level >= 40) return "developing";
  return "gap";
}

/**
 * Combines the learner's self-reported skills with (optional) assessment
 * answers to produce a 0-100 level + status per required skill.
 * `answers` may be null (profile just created, no assessment taken yet).
 */
function computeSkillLevels(career, currentSkills, answers) {
  const required = getRequiredSkills(career);

  const perSkillAnswers = {};
  (answers || []).forEach((a) => {
    if (!perSkillAnswers[a.skill]) perSkillAnswers[a.skill] = [];
    perSkillAnswers[a.skill].push(a.correct);
  });

  const skills = required.map((name) => {
    let level = selfReportedLevel(name, currentSkills);

    const results = perSkillAnswers[name];
    if (results && results.length) {
      const correctCount = results.filter(Boolean).length;
      const wrongCount = results.length - correctCount;
      level += correctCount * 25 - wrongCount * 10;
    }

    level = Math.max(0, Math.min(100, level));
    return { name, level, status: statusFor(level) };
  });

  // Priority skill = the lowest-level skill, ties broken by career order
  // (which roughly follows learning-dependency order).
  let priority = skills[0];
  skills.forEach((s) => {
    if (s.level < priority.level) priority = s;
  });

  return { skills, prioritySkill: priority ? priority.name : "" };
}

module.exports = { computeSkillLevels, statusFor, normalize };
