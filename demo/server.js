// PathAI DEMO server.
//
// This runs with ZERO external dependencies (just Node's built-in modules)
// so it works in sandboxes without npm registry / MongoDB access. It
// implements the exact same API contract as /backend (Express + Mongoose +
// JWT + bcrypt) using an in-memory store instead of MongoDB, and Node's
// built-in `crypto` instead of bcryptjs/jsonwebtoken.
//
// For real deployment, use the /backend + /frontend folders instead — this
// demo folder exists purely so the app is runnable in this environment.

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const { CAREER_LIST, getAssessmentQuestions, getCareerData, getRequiredSkills } = require("./utils/careerData");
const { computeSkillLevels } = require("./utils/skillEngine");

const PORT = process.env.PORT || 5000;
const JWT_SECRET = "pathai_demo_secret_key";
const PUBLIC_DIR = path.join(__dirname, "public");

// ---------- In-memory "database" ----------
const db = {
  users: new Map(), // id -> user
  usersByEmail: new Map(), // email -> id
  skills: new Map(), // userId -> skillDoc
  assessments: new Map(), // userId -> [assessments]
  roadmaps: new Map() // userId -> roadmap
};
let nextId = 1;
const newId = () => String(nextId++);

// ---------- Password hashing (scrypt, built into Node) ----------
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}
function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(":");
  const check = crypto.scryptSync(password, salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(check, "hex"));
}

// ---------- Minimal JWT (HMAC-SHA256), same shape as a real JWT ----------
function base64url(input) {
  return Buffer.from(input).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function signToken(payload) {
  const header = base64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = base64url(JSON.stringify({ ...payload, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 }));
  const sig = crypto.createHmac("sha256", JWT_SECRET).update(`${header}.${body}`).digest("base64url");
  return `${header}.${body}.${sig}`;
}
function verifyToken(token) {
  try {
    const [header, body, sig] = token.split(".");
    const expected = crypto.createHmac("sha256", JWT_SECRET).update(`${header}.${body}`).digest("base64url");
    if (sig !== expected) return null;
    const payload = JSON.parse(Buffer.from(body, "base64url").toString());
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

// ---------- Gemini (optional, only used if GEMINI_API_KEY is set) ----------
async function generateWithGemini(prompt, fallback) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return fallback;
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: 120 } })
    });
    if (!response.ok) return fallback;
    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text && text.trim() ? text.trim() : fallback;
  } catch {
    return fallback;
  }
}

// ---------- Helpers ----------
function publicUser(u) {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    careerGoal: u.careerGoal,
    experienceLevel: u.experienceLevel,
    currentSkills: u.currentSkills,
    dailyStudyHours: u.dailyStudyHours,
    targetTimelineMonths: u.targetTimelineMonths,
    profileCompleted: u.profileCompleted
  };
}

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
      completed: skillInfo ? skillInfo.status === "strong" : false
    };
  });
}

function ensureSkillDoc(user) {
  let doc = db.skills.get(user.id);
  if (!doc) {
    const { skills, prioritySkill } = computeSkillLevels(user.careerGoal, user.currentSkills, null);
    doc = { career: user.careerGoal, skills, prioritySkill };
    db.skills.set(user.id, doc);
  }
  return doc;
}

function ensureRoadmap(user) {
  let roadmap = db.roadmaps.get(user.id);
  if (roadmap && roadmap.career === user.careerGoal) return roadmap;
  const skillDoc = ensureSkillDoc(user);
  const steps = buildSteps(user.careerGoal, skillDoc.skills);
  roadmap = { career: user.careerGoal, steps };
  db.roadmaps.set(user.id, roadmap);
  return roadmap;
}

function fallbackReason(skillName, status, career) {
  if (status === "gap") return `This is one of your biggest skill gaps for becoming a ${career}, so building it now unlocks the most progress.`;
  if (status === "developing") return `You already have some ${skillName} knowledge — this resource turns it into a strong, job-ready skill for ${career}.`;
  return `Even though ${skillName} is already a strength, this keeps it sharp on your path to ${career}.`;
}

function send(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch {
        resolve({});
      }
    });
  });
}

function getAuthUser(req) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload) return null;
  return db.users.get(payload.id) || null;
}

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };

function serveStatic(req, res) {
  let filePath = req.url === "/" ? "/index.html" : req.url;
  filePath = path.join(PUBLIC_DIR, decodeURIComponent(filePath.split("?")[0]));
  if (!filePath.startsWith(PUBLIC_DIR)) return send(res, 403, { message: "Forbidden" });

  fs.readFile(filePath, (err, content) => {
    if (err) {
      // SPA fallback -> index.html
      fs.readFile(path.join(PUBLIC_DIR, "index.html"), (e2, indexContent) => {
        if (e2) return send(res, 404, { message: "Not found" });
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(indexContent);
      });
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(content);
  });
}

// ---------- Route handler ----------
async function handleApi(req, res, pathname) {
  const method = req.method;

  if (pathname === "/api/health" && method === "GET") {
    return send(res, 200, { status: "ok", db: "in-memory (demo mode)" });
  }

  if (pathname === "/api/profile/careers" && method === "GET") {
    return send(res, 200, { careers: CAREER_LIST });
  }

  if (pathname === "/api/auth/signup" && method === "POST") {
    const { name, email, password } = await readBody(req);
    if (!name || !email || !password) return send(res, 400, { message: "Name, email and password are required." });
    if (password.length < 6) return send(res, 400, { message: "Password must be at least 6 characters." });
    const emailKey = email.toLowerCase().trim();
    if (db.usersByEmail.has(emailKey)) return send(res, 409, { message: "An account with this email already exists." });

    const id = newId();
    const user = {
      id,
      name,
      email: emailKey,
      passwordHash: hashPassword(password),
      careerGoal: "",
      experienceLevel: "",
      currentSkills: [],
      dailyStudyHours: 1,
      targetTimelineMonths: 3,
      profileCompleted: false
    };
    db.users.set(id, user);
    db.usersByEmail.set(emailKey, id);
    const token = signToken({ id });
    return send(res, 201, { token, user: publicUser(user) });
  }

  if (pathname === "/api/auth/login" && method === "POST") {
    const { email, password } = await readBody(req);
    if (!email || !password) return send(res, 400, { message: "Email and password are required." });
    const id = db.usersByEmail.get(email.toLowerCase().trim());
    const user = id && db.users.get(id);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return send(res, 401, { message: "Invalid email or password." });
    }
    const token = signToken({ id: user.id });
    return send(res, 200, { token, user: publicUser(user) });
  }

  // ---- everything below requires auth ----
  const user = getAuthUser(req);
  if (pathname.startsWith("/api/profile/me") || pathname.startsWith("/api/assessment") ||
      pathname.startsWith("/api/skills") || pathname.startsWith("/api/recommendations") ||
      pathname.startsWith("/api/roadmap") || pathname.startsWith("/api/progress") ||
      (pathname === "/api/profile" && method === "PUT")) {
    if (!user) return send(res, 401, { message: "No token provided. Please log in." });
  }

  if (pathname === "/api/profile/me" && method === "GET") {
    return send(res, 200, { user: publicUser(user) });
  }

  if (pathname === "/api/profile" && method === "PUT") {
    const { name, careerGoal, experienceLevel, currentSkills, dailyStudyHours, targetTimelineMonths } = await readBody(req);
    if (!careerGoal || !CAREER_LIST.includes(careerGoal)) return send(res, 400, { message: "Please choose a valid career goal." });
    user.name = name || user.name;
    user.careerGoal = careerGoal;
    user.experienceLevel = experienceLevel || "Beginner";
    user.currentSkills = Array.isArray(currentSkills) ? currentSkills : [];
    user.dailyStudyHours = Number(dailyStudyHours) || 1;
    user.targetTimelineMonths = Number(targetTimelineMonths) || 3;
    user.profileCompleted = true;
    // Changing career goal invalidates any previous skill/roadmap doc.
    db.skills.delete(user.id);
    db.roadmaps.delete(user.id);
    return send(res, 200, { user: publicUser(user) });
  }

  if (pathname === "/api/assessment/questions" && method === "GET") {
    if (!user.careerGoal) return send(res, 400, { message: "Please complete your learner profile first." });
    const questions = getAssessmentQuestions(user.careerGoal).map((q, i) => ({ index: i, question: q.q, options: q.options, skill: q.skill }));
    return send(res, 200, { career: user.careerGoal, questions });
  }

  if (pathname === "/api/assessment/submit" && method === "POST") {
    if (!user.careerGoal) return send(res, 400, { message: "Please complete your learner profile first." });
    const { answers: submitted } = await readBody(req);
    const bank = getAssessmentQuestions(user.careerGoal);
    const answers = bank.map((q, i) => {
      const found = (submitted || []).find((a) => a.index === i);
      const selected = found ? found.selected : -1;
      return { question: q.q, skill: q.skill, selected, correct: selected === q.answer };
    });
    const correctCount = answers.filter((a) => a.correct).length;
    const score = Math.round((correctCount / bank.length) * 100);

    const list = db.assessments.get(user.id) || [];
    list.push({ career: user.careerGoal, answers, score, createdAt: Date.now() });
    db.assessments.set(user.id, list);

    const { skills, prioritySkill } = computeSkillLevels(user.careerGoal, user.currentSkills, answers);
    db.skills.set(user.id, { career: user.careerGoal, skills, prioritySkill });
    db.roadmaps.delete(user.id); // force roadmap rebuild with fresh levels

    return send(res, 201, { score, correctCount, total: bank.length, skills, prioritySkill });
  }

  if (pathname === "/api/skills/gap-analysis" && method === "GET") {
    if (!user.careerGoal) return send(res, 400, { message: "Please complete your learner profile first." });
    const doc = ensureSkillDoc(user);
    const strong = doc.skills.filter((s) => s.status === "strong");
    const developing = doc.skills.filter((s) => s.status === "developing");
    const gaps = doc.skills.filter((s) => s.status === "gap");
    return send(res, 200, { career: doc.career, skills: doc.skills, strong, developing, gaps, prioritySkill: doc.prioritySkill });
  }

  if (pathname === "/api/recommendations" && method === "GET") {
    if (!user.careerGoal) return send(res, 400, { message: "Please complete your learner profile first." });
    const career = user.careerGoal;
    const careerData = getCareerData(career);
    const doc = ensureSkillDoc(user);

    const gaps = doc.skills.filter((s) => s.status === "gap");
    const developing = doc.skills.filter((s) => s.status === "developing");
    let targetSkills = [...gaps, ...developing].slice(0, 3);
    if (targetSkills.length === 0) targetSkills = doc.skills.slice(0, 2);

    const items = [];
    for (const skill of targetSkills) {
      const course = careerData.resources.find((r) => r.skill === skill.name);
      const task = careerData.practiceTasks.find((t) => t.skill === skill.name);
      const project = careerData.projects.find((p) => p.skill === skill.name);
      const prompt = `In one short encouraging sentence (max 30 words), explain why studying "${skill.name}" is recommended next on the path to becoming a ${career}. Status: "${skill.status}".`;
      const reason = await generateWithGemini(prompt, fallbackReason(skill.name, skill.status, career));
      if (course) items.push({ skill: skill.name, category: "course", title: course.title, url: course.url, reason });
      if (task) items.push({ skill: skill.name, category: "practice", title: task.title, reason });
      if (project) items.push({ skill: skill.name, category: "project", title: project.title, reason });
    }
    return send(res, 200, { career, recommendations: items });
  }

  if (pathname === "/api/roadmap" && method === "GET") {
    if (!user.careerGoal) return send(res, 400, { message: "Please complete your learner profile first." });
    const roadmap = ensureRoadmap(user);
    return send(res, 200, { roadmap });
  }

  if (pathname === "/api/roadmap/refresh" && method === "POST") {
    if (!user.careerGoal) return send(res, 400, { message: "Please complete your learner profile first." });
    const doc = ensureSkillDoc(user);
    const prev = db.roadmaps.get(user.id);
    const previouslyCompleted = new Set(prev ? prev.steps.filter((s) => s.completed).map((s) => s.skill) : []);
    const steps = buildSteps(user.careerGoal, doc.skills).map((s) => ({ ...s, completed: s.completed || previouslyCompleted.has(s.skill) }));
    const roadmap = { career: user.careerGoal, steps };
    db.roadmaps.set(user.id, roadmap);
    return send(res, 200, { roadmap });
  }

  const toggleMatch = pathname.match(/^\/api\/roadmap\/(\d+)\/toggle$/);
  if (toggleMatch && method === "PATCH") {
    const order = Number(toggleMatch[1]);
    const roadmap = db.roadmaps.get(user.id);
    if (!roadmap) return send(res, 404, { message: "Roadmap not found." });
    const step = roadmap.steps.find((s) => s.order === order);
    if (!step) return send(res, 404, { message: "Roadmap step not found." });
    step.completed = !step.completed;
    return send(res, 200, { roadmap });
  }

  if (pathname === "/api/progress" && method === "GET") {
    if (!user.careerGoal) return send(res, 200, { profileCompleted: false, message: "Complete your learner profile to see your dashboard." });
    const doc = ensureSkillDoc(user);
    const roadmap = ensureRoadmap(user);
    const assessments = db.assessments.get(user.id) || [];
    const latest = assessments[assessments.length - 1];

    const totalSteps = roadmap.steps.length;
    const completedSteps = roadmap.steps.filter((s) => s.completed).length;
    const roadmapProgress = totalSteps ? Math.round((completedSteps / totalSteps) * 100) : 0;
    const nextStep = roadmap.steps.find((s) => !s.completed);
    const nextAction = nextStep ? `Focus on: ${nextStep.title}` : "You've completed your roadmap — pick a new, more advanced career goal!";

    return send(res, 200, {
      profileCompleted: true,
      name: user.name,
      careerGoal: user.careerGoal,
      experienceLevel: user.experienceLevel,
      dailyStudyHours: user.dailyStudyHours,
      targetTimelineMonths: user.targetTimelineMonths,
      latestAssessmentScore: latest ? latest.score : null,
      skills: doc.skills,
      prioritySkill: doc.prioritySkill,
      roadmapProgress,
      completedSteps,
      totalSteps,
      nextAction,
      careerRequiredSkills: getCareerData(user.careerGoal).requiredSkills
    });
  }

  return send(res, 404, { message: "Not found." });
}

const server = http.createServer(async (req, res) => {
  const pathname = req.url.split("?")[0];

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS"
    });
    return res.end();
  }

  if (pathname.startsWith("/api/")) {
    try {
      await handleApi(req, res, pathname);
    } catch (err) {
      send(res, 500, { message: "Server error.", error: err.message });
    }
  } else {
    serveStatic(req, res);
  }
});

server.listen(PORT, () => {
  console.log(`PathAI DEMO server running at http://localhost:${PORT}`);
  console.log(`(In-memory storage — data resets on restart. See /backend for the real MongoDB version.)`);
});
