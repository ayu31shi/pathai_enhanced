const { askAI, isAIEnabled } = require("./aiClient");

async function careerAssistant({ message, user, history = [] }) {
  const context = {
    name: user.name,
    careerGoal: user.careerGoal,
    experienceLevel: user.experienceLevel,
    currentSkills: user.currentSkills,
    dailyStudyHours: user.dailyStudyHours,
    targetTimelineMonths: user.targetTimelineMonths
  };

  if (isAIEnabled()) {
    const systemPrompt = `
You are PATHAI, an AI career and learning assistant embedded in a career-guidance web app.

Your job is to help a learner achieve their career goal.

Use the learner profile provided in the context, and the recent conversation
history if provided, to keep your answers relevant and consistent.

Give practical, concise and personalized answers.

You can help with:
- career guidance
- skill gaps
- learning plans
- roadmap decisions
- project suggestions
- interview preparation
- DSA preparation
- MERN development
- learning priorities

Never invent information about the learner.

If the learner asks what they should learn next,
base the answer on their current skills and career goal.

Format with short paragraphs or a short bullet list when it helps readability.
Keep the response under 180 words.
`;

    const historyText = history.length
      ? history.map((h) => `${h.role === "user" ? "Learner" : "PATHAI"}: ${h.text}`).join("\n")
      : "(no prior messages)";

    const answer = await askAI(
      systemPrompt,
      `
Learner profile:

${JSON.stringify(context, null, 2)}

Recent conversation:

${historyText}

Learner message:

${message}
`
    );

    if (answer) {
      return answer;
    }
  }

  return fallbackResponse(message, user);
}

function fallbackResponse(message, user) {
  const text = message.toLowerCase();
  const goal = user.careerGoal || "your target career";

  const greetings = ["hi", "hello", "hey", "yo", "hii", "helo"];
  if (greetings.some((g) => text === g || text.startsWith(g + " ") || text.startsWith(g + "!"))) {
    return `Hey${user.name ? " " + user.name.split(" ")[0] : ""}! 👋 I'm PATHAI. Ask me about your roadmap, skill gaps, project ideas, or interview prep for ${goal}.`;
  }

  if (text.includes("thank")) {
    return "You're welcome! Keep going — consistent daily practice is what moves the needle. Anything else you'd like to plan out?";
  }

  if (text.includes("interview")) {
    return `For ${goal} interviews: revise your strongest projects out loud, practice explaining trade-offs (not just syntax), and run timed mock problems for the technical rounds. Want a focused prep checklist for your priority skill?`;
  }

  if (text.includes("dsa") || text.includes("data structure") || text.includes("algorithm")) {
    return "For DSA: build a steady habit — arrays/strings and hashing first, then two pointers, sliding window, trees, and graphs. Aim for consistency (a few problems a day) over long, irregular binges.";
  }

  if (text.includes("next") || text.includes("learn") || text.includes("roadmap")) {
    if (user.currentSkills?.length) {
      return `Based on your profile, prioritize the skills most critical for ${goal} that you haven't marked as strong yet. Your current skills: ${user.currentSkills.join(", ")}. Check your Roadmap page for the exact next step.`;
    }
    return "Complete your profile and assessment first. PATHAI will then identify your skill gaps and build a personalized learning path for you.";
  }

  if (text.includes("skill") || text.includes("weak") || text.includes("gap")) {
    return "Take the skill assessment (or revisit it) to identify your strengths and weak areas. PATHAI will prioritize the skills with the biggest impact on your target career.";
  }

  if (text.includes("project")) {
    return `Pick projects that directly showcase the skills required for ${goal}. Start small and scoped, ship it end-to-end, then layer in one or two advanced features for your portfolio.`;
  }

  if (text.includes("time") || text.includes("how long") || text.includes("schedule")) {
    return `With ${user.dailyStudyHours || 1}h/day, your current target timeline is ${user.targetTimelineMonths || 3} months. Stay consistent — it's the daily habit, not occasional long sessions, that gets you there fastest.`;
  }

  return `I'm your PATHAI career assistant. Ask me about your roadmap, skill gaps, project ideas, interview prep, or what to learn next for ${goal}.`;
}

module.exports = {
  careerAssistant
};
