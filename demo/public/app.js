// PathAI demo frontend — plain JS (no build step) so it runs directly
// against the zero-dependency demo server. Mirrors the React app's flow.

const state = { user: null, careers: [] };

function token() { return localStorage.getItem("pathai_token"); }
function setToken(t) { t ? localStorage.setItem("pathai_token", t) : localStorage.removeItem("pathai_token"); }

async function api(path, method = "GET", body) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...(token() ? { Authorization: `Bearer ${token()}` } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

function go(hash) { window.location.hash = hash; }

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ---------- Navbar ----------
function renderNavbar() {
  const el = document.getElementById("navbar");
  const loggedIn = !!state.user;
  el.innerHTML = `
    <header class="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-100">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#/" class="flex items-center gap-2 font-extrabold text-xl text-navy-900">
          <span class="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-blue to-brand-teal flex items-center justify-center text-white text-sm">P</span>
          PathAI
        </a>
        <nav class="flex items-center gap-2 sm:gap-4">
          ${loggedIn ? `
            <a href="#/dashboard" class="hidden sm:inline text-sm font-medium text-slate-600 hover:text-navy-900">Dashboard</a>
            <a href="#/roadmap" class="hidden sm:inline text-sm font-medium text-slate-600 hover:text-navy-900">Roadmap</a>
            <a href="#/recommendations" class="hidden sm:inline text-sm font-medium text-slate-600 hover:text-navy-900">Recommendations</a>
            <button id="logoutBtn" class="btn-secondary !px-4 !py-2 text-sm">Logout</button>
          ` : `
            <a href="#/login" class="text-sm font-medium text-slate-600 hover:text-navy-900">Log in</a>
            <a href="#/signup" class="btn-primary !px-4 !py-2 text-sm">Get Started</a>
          `}
        </nav>
      </div>
    </header>`;
  if (loggedIn) document.getElementById("logoutBtn").onclick = () => { setToken(null); state.user = null; renderNavbar(); go("#/"); };
}

// ---------- Pages ----------
function pageLanding() {
  return `
  <section class="bg-brand-gradient text-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-24 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <span class="inline-block text-xs font-semibold tracking-wide uppercase bg-white/10 text-teal-200 px-3 py-1 rounded-full mb-5">AI-Powered Learning Paths</span>
        <h1 class="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">Your career goal.<br/> Your personalized path.</h1>
        <p class="text-slate-200 text-lg mb-8 max-w-md">PathAI turns your career goal and current skills into a clear, step-by-step learning roadmap — with the right resources at the right time.</p>
        <div class="flex flex-wrap gap-3">
          <a href="#/signup" class="btn-primary !px-6 !py-3 text-base">Get Started Free</a>
          <a href="#how-it-works" class="btn-secondary !bg-white/10 !text-white !border-white/20 !px-6 !py-3 text-base hover:!bg-white/20">How it works</a>
        </div>
      </div>
      <div class="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur">
        <div class="bg-white rounded-xl p-5 text-navy-900 shadow-xl">
          <p class="text-xs font-semibold text-slate-400 mb-3">SAMPLE ROADMAP · Full Stack Developer</p>
          ${["JavaScript","React","Node.js","MongoDB","Full Stack Project"].map((s,i)=>`
            <div class="flex items-center gap-3 py-2 border-b last:border-0 border-slate-100">
              <span class="w-6 h-6 rounded-full bg-brand-teal/10 text-brand-teal text-xs font-bold flex items-center justify-center">${i+1}</span>
              <span class="text-sm font-medium">${s}</span>
            </div>`).join("")}
        </div>
      </div>
    </div>
  </section>

  <section class="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center">
    <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 mb-4">What is PathAI?</h2>
    <p class="text-slate-600 max-w-2xl mx-auto">PathAI is a learning-path recommender that replaces generic "top 10 courses" lists with a plan built around <span class="font-semibold text-navy-900">you</span> — your goal, your current skills, and a short assessment that measures where you actually stand today.</p>
  </section>

  <section class="bg-slate-50 py-16">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 text-center mb-10">Everything you need to learn with direction</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        ${[
          ["🎯","Skill Gap Analysis","See exactly which skills you already have, which are developing, and which are true gaps for your target career."],
          ["🗺️","Personalized Roadmap","A step-by-step path built from your own assessment results — not a generic course list."],
          ["✨","Smart Recommendations","Courses, practice tasks and projects picked for your gaps, each with a clear reason why."],
          ["📈","Progress Tracking","Mark roadmap steps complete and watch your dashboard update in real time."]
        ].map(([icon,title,desc])=>`
          <div class="card hover:shadow-md transition-shadow">
            <div class="text-3xl mb-3">${icon}</div>
            <h3 class="font-semibold text-navy-900 mb-2">${title}</h3>
            <p class="text-sm text-slate-600">${desc}</p>
          </div>`).join("")}
      </div>
    </div>
  </section>

  <section id="how-it-works" class="max-w-6xl mx-auto px-4 sm:px-6 py-16">
    <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 text-center mb-10">How PathAI works</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      ${[
        ["01","Tell us your goal","Share your career goal, current skills and how much time you can study."],
        ["02","Take a quick assessment","A short, career-specific quiz estimates your real skill levels."],
        ["03","Get your roadmap","PathAI analyzes your gaps and builds a personalized learning path."],
        ["04","Learn & track progress","Follow recommended resources and check off roadmap steps as you grow."]
      ].map(([n,title,desc])=>`
        <div class="card">
          <span class="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-brand-blue to-brand-teal">${n}</span>
          <h3 class="font-semibold text-navy-900 mt-2 mb-2">${title}</h3>
          <p class="text-sm text-slate-600">${desc}</p>
        </div>`).join("")}
    </div>
  </section>

  <section class="bg-brand-gradient text-white">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
      <h2 class="text-2xl sm:text-3xl font-bold mb-4">Ready to see your learning path?</h2>
      <p class="text-slate-200 mb-8">It takes less than 5 minutes to get your first personalized roadmap.</p>
      <a href="#/signup" class="btn-primary !px-8 !py-3 text-base">Get Started</a>
    </div>
  </section>
  <footer class="py-8 text-center text-sm text-slate-400">© 2026 PathAI. Built for learners, by learners.</footer>
  `;
}

function authForm(mode) {
  const isSignup = mode === "signup";
  return `
  <div class="min-h-[85vh] flex items-center justify-center bg-brand-gradient-soft px-4 py-12">
    <div class="w-full max-w-md card">
      <h1 class="text-2xl font-bold text-navy-900 mb-1">${isSignup ? "Create your account" : "Welcome back"}</h1>
      <p class="text-sm text-slate-500 mb-6">${isSignup ? "Start your personalized learning journey." : "Log in to continue your learning path."}</p>
      <div id="authError" class="hidden mb-4 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2"></div>
      <form id="authForm" class="space-y-4">
        ${isSignup ? `<div><label class="block text-sm font-medium text-slate-700 mb-1">Full name</label><input class="input" name="name" placeholder="Jane Doe" required /></div>` : ""}
        <div><label class="block text-sm font-medium text-slate-700 mb-1">Email</label><input class="input" type="email" name="email" placeholder="jane@example.com" required /></div>
        <div><label class="block text-sm font-medium text-slate-700 mb-1">Password</label><input class="input" type="password" name="password" placeholder="${isSignup ? "At least 6 characters" : "••••••••"}" required minlength="6" /></div>
        <button class="btn-primary w-full" type="submit">${isSignup ? "Sign up" : "Log in"}</button>
      </form>
      <p class="text-sm text-slate-500 mt-6 text-center">
        ${isSignup ? `Already have an account? <a href="#/login" class="text-brand-blue font-medium">Log in</a>` : `Don't have an account? <a href="#/signup" class="text-brand-blue font-medium">Sign up</a>`}
      </p>
    </div>
  </div>`;
}

function attachAuthForm(mode) {
  const form = document.getElementById("authForm");
  const errEl = document.getElementById("authError");
  form.onsubmit = async (e) => {
    e.preventDefault();
    errEl.classList.add("hidden");
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());
    try {
      const data = await api(mode === "signup" ? "/auth/signup" : "/auth/login", "POST", payload);
      setToken(data.token);
      state.user = data.user;
      renderNavbar();
      go(data.user.profileCompleted ? "#/dashboard" : "#/profile");
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove("hidden");
    }
  };
}

async function pageProfile() {
  if (!state.careers.length) {
    const { careers } = await api("/profile/careers");
    state.careers = careers;
  }
  const u = state.user || {};
  return `
  <div class="max-w-2xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="text-2xl font-bold text-navy-900 mb-1">Your learner profile</h1>
    <p class="text-slate-500 mb-8">This helps PathAI understand where you're starting from and where you want to go.</p>
    <form id="profileForm" class="card space-y-5">
      <div id="profileError" class="hidden text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2"></div>
      <div><label class="block text-sm font-medium text-slate-700 mb-1">Name</label><input class="input" name="name" value="${escapeHtml(u.name || "")}" required /></div>
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1">Career goal</label>
        <select class="input" name="careerGoal" required>
          <option value="">Select a career goal…</option>
          ${state.careers.map((c) => `<option value="${c}" ${u.careerGoal === c ? "selected" : ""}>${c}</option>`).join("")}
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1">Experience level</label>
        <select class="input" name="experienceLevel">
          ${["Beginner","Intermediate","Advanced"].map((l) => `<option ${u.experienceLevel === l ? "selected" : ""}>${l}</option>`).join("")}
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1">Current skills</label>
        <input class="input" name="currentSkills" value="${escapeHtml((u.currentSkills || []).join(", "))}" placeholder="e.g. HTML/CSS, JavaScript, SQL" />
        <p class="text-xs text-slate-400 mt-1">Comma-separated. Leave blank if you're starting from scratch.</p>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div><label class="block text-sm font-medium text-slate-700 mb-1">Daily study hours</label><input class="input" type="number" min="0.5" max="12" step="0.5" name="dailyStudyHours" value="${u.dailyStudyHours || 1}" /></div>
        <div><label class="block text-sm font-medium text-slate-700 mb-1">Target timeline (months)</label><input class="input" type="number" min="1" max="24" name="targetTimelineMonths" value="${u.targetTimelineMonths || 3}" /></div>
      </div>
      <button class="btn-primary w-full" type="submit">Save & continue to assessment</button>
    </form>
  </div>`;
}

function attachProfileForm() {
  const form = document.getElementById("profileForm");
  const errEl = document.getElementById("profileError");
  form.onsubmit = async (e) => {
    e.preventDefault();
    errEl.classList.add("hidden");
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());
    payload.currentSkills = payload.currentSkills.split(",").map((s) => s.trim()).filter(Boolean);
    payload.dailyStudyHours = Number(payload.dailyStudyHours);
    payload.targetTimelineMonths = Number(payload.targetTimelineMonths);
    try {
      const data = await api("/profile", "PUT", payload);
      state.user = data.user;
      go("#/assessment");
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove("hidden");
    }
  };
}

let assessmentState = { career: "", questions: [], answers: {} };

async function pageAssessment() {
  const data = await api("/assessment/questions");
  assessmentState = { career: data.career, questions: data.questions, answers: {} };
  return renderAssessmentQuestions();
}

function renderAssessmentQuestions() {
  const { career, questions } = assessmentState;
  return `
  <div class="max-w-2xl mx-auto px-4 sm:px-6 py-12">
    <h1 class="text-2xl font-bold text-navy-900 mb-1">Quick skill assessment</h1>
    <p class="text-slate-500 mb-8">5 questions based on your goal: <span class="font-semibold">${career}</span>.</p>
    <div id="assessmentError" class="hidden mb-4 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2"></div>
    <div class="space-y-5">
      ${questions.map((q) => `
        <div class="card">
          <p class="font-medium text-navy-900 mb-4">${q.index + 1}. ${escapeHtml(q.question)}</p>
          <div class="space-y-2" data-qindex="${q.index}">
            ${q.options.map((opt, i) => `
              <label class="option-label flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-2.5 cursor-pointer hover:bg-slate-50 transition-colors" data-qindex="${q.index}" data-optindex="${i}">
                <input type="radio" name="q-${q.index}" class="accent-brand-blue" />
                <span class="text-sm text-slate-700">${escapeHtml(opt)}</span>
              </label>`).join("")}
          </div>
        </div>`).join("")}
    </div>
    <button id="submitAssessment" class="btn-primary w-full mt-6" disabled>Submit assessment</button>
  </div>`;
}

function attachAssessment() {
  const submitBtn = document.getElementById("submitAssessment");
  const errEl = document.getElementById("assessmentError");

  document.querySelectorAll(".option-label").forEach((label) => {
    label.onclick = () => {
      const qi = Number(label.dataset.qindex);
      const oi = Number(label.dataset.optindex);
      assessmentState.answers[qi] = oi;
      label.querySelector("input").checked = true;
      document.querySelectorAll(`.option-label[data-qindex="${qi}"]`).forEach((l) => {
        l.classList.toggle("border-brand-blue", Number(l.dataset.optindex) === oi);
        l.classList.toggle("bg-blue-50", Number(l.dataset.optindex) === oi);
      });
      submitBtn.disabled = Object.keys(assessmentState.answers).length < assessmentState.questions.length;
    };
  });

  submitBtn.onclick = async () => {
    errEl.classList.add("hidden");
    const answers = Object.entries(assessmentState.answers).map(([index, selected]) => ({ index: Number(index), selected }));
    try {
      const result = await api("/assessment/submit", "POST", { answers });
      document.getElementById("app").innerHTML = `
        <div class="max-w-xl mx-auto px-4 sm:px-6 py-16 text-center">
          <div class="card">
            <div class="text-5xl mb-4">🎉</div>
            <h1 class="text-2xl font-bold text-navy-900 mb-2">Assessment complete!</h1>
            <p class="text-slate-600 mb-6">You scored <span class="font-bold text-brand-blue">${result.score}%</span> (${result.correctCount}/${result.total} correct) for <span class="font-semibold">${assessmentState.career}</span>.</p>
            <p class="text-sm text-slate-500 mb-6">Priority skill to focus on next: <span class="font-semibold text-navy-900">${result.prioritySkill}</span></p>
            <button id="goDashboard" class="btn-primary w-full">View my dashboard</button>
          </div>
        </div>`;
      document.getElementById("goDashboard").onclick = () => go("#/dashboard");
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove("hidden");
    }
  };
}

function skillBar({ name, level, status }) {
  const styles = {
    strong: { bar: "bg-teal-500", badge: "badge-strong", label: "Strong" },
    developing: { bar: "bg-amber-500", badge: "badge-developing", label: "Developing" },
    gap: { bar: "bg-rose-500", badge: "badge-gap", label: "Gap" }
  }[status] || {};
  return `
  <div>
    <div class="flex items-center justify-between mb-1.5">
      <span class="text-sm font-medium text-slate-700">${name}</span>
      <span class="text-xs font-semibold px-2 py-0.5 rounded-full ${styles.badge}">${styles.label}</span>
    </div>
    <div class="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
      <div class="h-full rounded-full ${styles.bar}" style="width:${level}%"></div>
    </div>
  </div>`;
}

async function pageDashboard() {
  const data = await api("/progress");
  if (!data.profileCompleted) {
    return `<div class="max-w-xl mx-auto px-4 py-16 text-center card"><p class="text-slate-600 mb-4">${data.message}</p><a href="#/profile" class="btn-primary">Complete your profile</a></div>`;
  }
  const gaps = data.skills.filter((s) => s.status === "gap");
  const developing = data.skills.filter((s) => s.status === "developing");
  return `
  <div class="max-w-5xl mx-auto px-4 sm:px-6 py-10">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-navy-900">Welcome back, ${escapeHtml(data.name.split(" ")[0])} 👋</h1>
      <p class="text-slate-500">Career goal: <span class="font-semibold text-navy-900">${data.careerGoal}</span></p>
    </div>
    <div class="grid sm:grid-cols-3 gap-5 mb-8">
      <div class="card"><p class="text-sm text-slate-500 mb-1">Roadmap progress</p><p class="text-3xl font-extrabold text-brand-blue">${data.roadmapProgress}%</p><p class="text-xs text-slate-400 mt-1">${data.completedSteps}/${data.totalSteps} steps completed</p></div>
      <div class="card"><p class="text-sm text-slate-500 mb-1">Latest assessment score</p><p class="text-3xl font-extrabold text-brand-teal">${data.latestAssessmentScore !== null ? data.latestAssessmentScore + "%" : "—"}</p><p class="text-xs text-slate-400 mt-1">${data.latestAssessmentScore !== null ? "Nice work!" : "Not taken yet"}</p></div>
      <div class="card"><p class="text-sm text-slate-500 mb-1">Recommended next action</p><p class="text-base font-semibold text-navy-900">${data.nextAction}</p></div>
    </div>
    <div class="grid md:grid-cols-2 gap-6">
      <div class="card">
        <div class="flex items-center justify-between mb-4"><h2 class="font-semibold text-navy-900">Skill levels</h2><span class="text-xs text-slate-400">${data.dailyStudyHours}h/day · ${data.targetTimelineMonths}mo target</span></div>
        <div class="space-y-4">${data.skills.map(skillBar).join("")}</div>
      </div>
      <div class="space-y-6">
        <div class="card">
          <h2 class="font-semibold text-navy-900 mb-3">Skill gap summary</h2>
          <p class="text-sm text-slate-600 mb-2"><span class="font-semibold text-rose-600">${gaps.length}</span> gap${gaps.length !== 1 ? "s" : ""}, <span class="font-semibold text-amber-600">${developing.length}</span> developing</p>
          <p class="text-sm text-slate-500 mb-4">Priority skill: <span class="font-semibold text-navy-900">${data.prioritySkill}</span></p>
          <a href="#/recommendations" class="btn-secondary w-full">View recommendations</a>
        </div>
        <div class="card">
          <h2 class="font-semibold text-navy-900 mb-3">Your roadmap</h2>
          <p class="text-sm text-slate-500 mb-4">${data.totalSteps} steps toward ${data.careerGoal}.</p>
          <a href="#/roadmap" class="btn-primary w-full">Open roadmap</a>
        </div>
      </div>
    </div>
  </div>`;
}

async function pageRoadmap() {
  const { roadmap } = await api("/roadmap");
  return renderRoadmap(roadmap);
}

function renderRoadmap(roadmap) {
  const completed = roadmap.steps.filter((s) => s.completed).length;
  const pct = roadmap.steps.length ? Math.round((completed / roadmap.steps.length) * 100) : 0;
  return `
  <div class="max-w-3xl mx-auto px-4 sm:px-6 py-10">
    <h1 class="text-2xl font-bold text-navy-900 mb-1">Your personalized roadmap</h1>
    <p class="text-slate-500 mb-6">Path to becoming a <span class="font-semibold">${roadmap.career}</span></p>
    <div class="card mb-8">
      <div class="flex items-center justify-between mb-2"><span class="text-sm font-medium text-slate-600">Overall progress</span><span class="text-sm font-semibold text-brand-blue">${pct}%</span></div>
      <div class="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-teal" style="width:${pct}%"></div></div>
    </div>
    <ol class="relative border-l-2 border-slate-200 ml-3 space-y-6">
      ${roadmap.steps.map((step) => `
        <li class="ml-6">
          <span class="absolute -left-[11px] w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${step.completed ? "bg-brand-teal border-brand-teal text-white" : "bg-white border-slate-300 text-slate-400"}">${step.completed ? "✓" : step.order + 1}</span>
          <div class="card !p-4 ${step.completed ? "opacity-70" : ""}">
            <div class="flex items-start justify-between gap-4">
              <div><h3 class="font-semibold text-navy-900">${step.order + 1}. ${step.title}</h3><p class="text-sm text-slate-500 mt-1">${step.description}</p></div>
              <button data-toggle="${step.order}" class="toggle-step shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg border ${step.completed ? "border-slate-200 text-slate-500 hover:bg-slate-50" : "border-brand-blue text-brand-blue hover:bg-blue-50"}">${step.completed ? "Mark incomplete" : "Mark complete"}</button>
            </div>
          </div>
        </li>`).join("")}
    </ol>
  </div>`;
}

function attachRoadmap() {
  document.querySelectorAll(".toggle-step").forEach((btn) => {
    btn.onclick = async () => {
      const { roadmap } = await api(`/roadmap/${btn.dataset.toggle}/toggle`, "PATCH");
      document.getElementById("app").innerHTML = renderRoadmap(roadmap);
      attachRoadmap();
    };
  });
}

async function pageRecommendations() {
  const data = await api("/recommendations");
  const categoryLabel = { course: "📘 Course", practice: "🛠️ Practice task", project: "🚀 Project" };
  return `
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10">
    <h1 class="text-2xl font-bold text-navy-900 mb-1">Recommended for you</h1>
    <p class="text-slate-500 mb-8">Picked based on your skill gaps for <span class="font-semibold">${data.career}</span>.</p>
    <div class="grid sm:grid-cols-2 gap-5">
      ${data.recommendations.map((item) => `
        <div class="card">
          <div class="flex items-center justify-between mb-2"><span class="text-xs font-semibold text-slate-400">${categoryLabel[item.category]}</span><span class="text-xs font-medium text-brand-blue bg-blue-50 px-2 py-0.5 rounded-full">${item.skill}</span></div>
          <h3 class="font-semibold text-navy-900 mb-2">${item.url ? `<a href="${item.url}" target="_blank" rel="noreferrer" class="hover:underline">${escapeHtml(item.title)}</a>` : escapeHtml(item.title)}</h3>
          <p class="text-sm text-slate-500 border-t border-slate-100 pt-2 mt-2"><span class="font-medium text-slate-600">Why: </span>${escapeHtml(item.reason)}</p>
        </div>`).join("")}
    </div>
  </div>`;
}

// ---------- Router ----------
const PROTECTED = ["#/profile", "#/assessment", "#/dashboard", "#/roadmap", "#/recommendations"];

async function render() {
  const hash = window.location.hash || "#/";
  const app = document.getElementById("app");

  if (PROTECTED.includes(hash) && !token()) {
    go("#/login");
    return;
  }

  try {
    if (hash === "#/") app.innerHTML = pageLanding();
    else if (hash === "#/signup") { app.innerHTML = authForm("signup"); attachAuthForm("signup"); }
    else if (hash === "#/login") { app.innerHTML = authForm("login"); attachAuthForm("login"); }
    else if (hash === "#/profile") { app.innerHTML = await pageProfile(); attachProfileForm(); }
    else if (hash === "#/assessment") { app.innerHTML = await pageAssessment(); attachAssessment(); }
    else if (hash === "#/dashboard") { app.innerHTML = await pageDashboard(); }
    else if (hash === "#/roadmap") { app.innerHTML = await pageRoadmap(); attachRoadmap(); }
    else if (hash === "#/recommendations") { app.innerHTML = await pageRecommendations(); }
    else app.innerHTML = pageLanding();
  } catch (err) {
    app.innerHTML = `<div class="max-w-xl mx-auto px-4 py-16 text-center"><p class="text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-4 py-3 inline-block">${escapeHtml(err.message)}</p></div>`;
  }
  window.scrollTo(0, 0);
}

async function init() {
  if (token()) {
    try {
      const { user } = await api("/profile/me");
      state.user = user;
    } catch {
      setToken(null);
    }
  }
  renderNavbar();
  render();
}

window.addEventListener("hashchange", () => { render(); renderNavbar(); });
init();
