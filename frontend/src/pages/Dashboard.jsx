
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import SkillBar from "../components/SkillBar.jsx";
import CareerChat from "../components/CareerChat";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/progress")
      .then(({ data }) => setData(data))
      .catch((err) => {
        setError(
          err.response?.data?.message ||
            "Could not load your dashboard."
        );
      })
      .finally(() => setLoading(false));
  }, []);

  /* ================= LOADING ================= */

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-72px)] bg-[#f8faff] flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-14 h-14 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-blue-100" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 animate-spin" />
          </div>

          <p className="mt-5 text-sm font-medium text-slate-500">
            Preparing your career intelligence...
          </p>
        </div>
      </div>
    );
  }

  /* ================= ERROR ================= */

  if (error) {
    return (
      <div className="min-h-[calc(100vh-72px)] bg-[#f8faff] flex items-center justify-center px-5">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-900/5 p-9 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-red-50 flex items-center justify-center text-2xl">
            !
          </div>

          <h2 className="text-xl font-black text-slate-900 mt-5">
            Dashboard unavailable
          </h2>

          <p className="text-sm text-slate-500 mt-2 leading-6">
            {error}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-7 px-6 py-3 rounded-xl bg-slate-950 text-white text-sm font-bold hover:bg-blue-600 transition"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  /* ================= PROFILE INCOMPLETE ================= */

  if (data && !data.profileCompleted) {
    return (
      <div className="min-h-[calc(100vh-72px)] bg-[#f8faff] px-5 py-16 flex items-center">
        <div className="max-w-3xl w-full mx-auto relative overflow-hidden bg-slate-950 rounded-[32px] shadow-2xl shadow-blue-900/10">
          
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-600/30 blur-[90px]" />
          <div className="absolute -bottom-40 -left-32 w-96 h-96 rounded-full bg-cyan-500/20 blur-[90px]" />

          <div className="relative p-8 sm:p-12 text-center text-white">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-white/10 border border-white/10 flex items-center justify-center text-4xl">
              ✦
            </div>

            <p className="text-xs font-bold tracking-[.2em] text-blue-300 mt-7">
              ONE STEP AWAY
            </p>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tight mt-3">
              Let's build your career path.
            </h1>

            <p className="max-w-xl mx-auto text-slate-400 mt-4 leading-7">
              {data.message ||
                "Complete your profile so PATHAI can understand your career goal and create a personalized learning journey."}
            </p>

            <Link
              to="/profile"
              className="inline-flex items-center gap-2 mt-8 px-7 py-3.5 rounded-xl bg-white text-slate-950 text-sm font-bold hover:bg-blue-50 transition"
            >
              Complete my profile
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* ================= DATA ================= */

  const skills = data.skills || [];

  const gaps = skills.filter(
    (skill) => skill.status === "gap"
  );

  const developing = skills.filter(
    (skill) => skill.status === "developing"
  );

  const strong = skills.filter(
    (skill) =>
      skill.status === "strong" ||
      skill.status === "mastered"
  );

  const progress = Math.min(
    Math.max(Number(data.roadmapProgress || 0), 0),
    100
  );

  const firstName = data.name?.split(" ")[0] || "there";

  const assessmentScore =
    data.latestAssessmentScore !== null &&
    data.latestAssessmentScore !== undefined
      ? data.latestAssessmentScore
      : null;

  /* ================= MAIN ================= */

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[#f7f9fc]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-slate-950 text-white">

        <div className="absolute inset-0 pointer-events-none">

          <div className="absolute -top-48 right-[5%] w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-[120px]" />

          <div className="absolute -bottom-60 left-[15%] w-[450px] h-[450px] rounded-full bg-cyan-500/10 blur-[120px]" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 py-10 lg:py-14">

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">

            <div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.06]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />

                <span className="text-[10px] font-bold tracking-[.18em] text-blue-200 uppercase">
                  Career intelligence
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-.035em] mt-5">
                Welcome back,{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  {firstName}
                </span>
                <span className="ml-2">👋</span>
              </h1>

              <p className="text-slate-400 mt-3 text-sm sm:text-base">
                Your path to{" "}
                <span className="text-white font-semibold">
                  {data.careerGoal || "your career goal"}
                </span>
                {" "}is taking shape.
              </p>

            </div>

            <div className="flex flex-wrap gap-3">

              <Link
                to="/assessment"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-white text-sm font-semibold hover:bg-white/10 transition"
              >
                <span>◎</span>
                Assess skills
              </Link>

              <Link
                to="/roadmap"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-950 text-sm font-bold hover:bg-blue-50 transition"
              >
                Continue roadmap
                <span>→</span>
              </Link>

            </div>

          </div>
        </div>
      </section>


      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="max-w-7xl mx-auto px-5 sm:px-6 py-8">


        {/* =====================================================
            TOP STATS
        ===================================================== */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

          <StatCard
            label="Roadmap progress"
            value={`${progress}%`}
            description={`${data.completedSteps || 0} of ${data.totalSteps || 0} steps completed`}
            icon="↗"
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
            progress={progress}
          />

          <StatCard
            label="Assessment score"
            value={
              assessmentScore !== null
                ? `${assessmentScore}%`
                : "—"
            }
            description={
              assessmentScore !== null
                ? "Latest assessment"
                : "Take your first assessment"
            }
            icon="◎"
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
          />

          <StatCard
            label="Skill gaps"
            value={gaps.length}
            description={`${developing.length} currently developing`}
            icon="◈"
            iconBg="bg-rose-50"
            iconColor="text-rose-600"
          />

          <StatCard
            label="Study target"
            value={
              <>
                {data.dailyStudyHours || 0}
                <span className="text-sm font-semibold text-slate-400">
                  {" "}h/day
                </span>
              </>
            }
            description={`Target: ${data.targetTimelineMonths || "—"} months`}
            icon="◷"
            iconBg="bg-violet-50"
            iconColor="text-violet-600"
          />

        </div>


        {/* =====================================================
            CAREER READINESS + PRIORITY
        ===================================================== */}

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-5 mt-5">

          {/* Readiness */}
          <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-200 p-6 sm:p-7">

            <div className="absolute right-0 top-0 w-48 h-48 bg-blue-50 rounded-full blur-3xl" />

            <div className="relative">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[.18em] text-blue-600">
                    Career readiness
                  </p>

                  <h2 className="text-2xl font-black text-slate-900 mt-2">
                    You're making progress.
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Keep moving through your personalized roadmap.
                  </p>
                </div>

                <div className="flex items-center gap-3">

                  <div className="relative w-20 h-20">

                    <div className="absolute inset-0 rounded-full border-[7px] border-slate-100" />

                    <div
                      className="absolute inset-0 rounded-full border-[7px] border-blue-600"
                      style={{
                        clipPath:
                          progress >= 75
                            ? "polygon(0 0,100% 0,100% 100%,0 100%)"
                            : "polygon(0 0,100% 0,100% 70%,0 70%)",
                      }}
                    />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-black text-slate-900">
                        {progress}%
                      </span>
                    </div>

                  </div>

                </div>

              </div>


              <div className="mt-7">

                <div className="flex justify-between text-xs mb-2">
                  <span className="font-semibold text-slate-500">
                    Overall roadmap
                  </span>

                  <span className="font-bold text-blue-600">
                    {progress}% complete
                  </span>
                </div>

                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">

                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 transition-all duration-700"
                    style={{ width: `${progress}%` }}
                  />

                </div>

              </div>

            </div>
          </div>


          {/* Priority */}
          <div className="relative overflow-hidden rounded-3xl bg-slate-950 text-white p-6 sm:p-7">

            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-blue-600/25 blur-[70px]" />

            <div className="relative">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[.18em] text-blue-300">
                    AI focus
                  </p>

                  <h2 className="text-xl font-black mt-2">
                    Your next opportunity
                  </h2>
                </div>

                <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-xl">
                  ✦
                </div>

              </div>

              <div className="mt-5 p-4 rounded-2xl bg-white/[0.06] border border-white/10">

                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                  Priority skill
                </p>

                <p className="text-lg font-black mt-2">
                  {data.prioritySkill || "Complete assessment"}
                </p>

              </div>

              <Link
                to="/recommendations"
                className="flex items-center justify-center gap-2 mt-4 px-5 py-3 rounded-xl bg-white text-slate-950 text-sm font-bold hover:bg-blue-50 transition"
              >
                See AI recommendations
                <span>→</span>
              </Link>

            </div>
          </div>

        </div>


        {/* =====================================================
            SKILLS + AI
        ===================================================== */}

        <div className="grid lg:grid-cols-[1.55fr_.85fr] gap-5 mt-5">

          {/* Skills */}
          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden">

            <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

              <div>

                <p className="text-[10px] uppercase tracking-[.18em] font-black text-blue-600">
                  Skill intelligence
                </p>

                <h2 className="text-xl font-black text-slate-900 mt-1">
                  Know where you stand
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Your current strengths and areas that need attention.
                </p>

              </div>

              <Link
                to="/assessment"
                className="text-sm font-bold text-blue-600 hover:text-blue-700"
              >
                Reassess →
              </Link>

            </div>


            <div className="p-6">

              {skills.length > 0 ? (
                <div className="space-y-5">

                  {skills.map((skill) => (
                    <SkillBar
                      key={skill.name}
                      {...skill}
                    />
                  ))}

                </div>
              ) : (
                <div className="py-12 text-center">

                  <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center text-2xl">
                    ◎
                  </div>

                  <h3 className="font-bold text-slate-900 mt-4">
                    No skill data yet
                  </h3>

                  <p className="text-sm text-slate-500 mt-1">
                    Take an assessment to generate your skill insights.
                  </p>

                  <Link
                    to="/assessment"
                    className="inline-flex mt-5 px-5 py-2.5 rounded-xl bg-slate-950 text-white text-sm font-bold hover:bg-blue-600 transition"
                  >
                    Take assessment →
                  </Link>

                </div>
              )}

            </div>
          </div>


          {/* AI Assistant */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 text-white p-6">

            <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-white/10 blur-3xl" />

            <div className="relative h-full flex flex-col">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-[10px] font-black uppercase tracking-[.18em] text-blue-100">
                    PATHAI AI
                  </p>

                  <h2 className="text-2xl font-black mt-2">
                    Your career copilot.
                  </h2>

                </div>

                <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/10 flex items-center justify-center text-xl">
                  ✦
                </div>

              </div>


              <p className="text-sm text-blue-50/90 leading-6 mt-5">
                Not sure what to learn next? Ask PATHAI about your roadmap,
                projects, DSA, interviews or career decisions.
              </p>


              <div className="mt-6 space-y-2">

                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-xs font-medium">
                  "What should I learn next?"
                </div>

                <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-xs font-medium">
                  "Which project should I build?"
                </div>

              </div>


              <Link
                to="/chat"
                className="mt-auto pt-6"
              >
                <div className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-blue-700 text-sm font-black hover:bg-blue-50 transition">
                  Open AI assistant
                  <span>→</span>
                </div>
              </Link>

            </div>
          </div>

        </div>


        {/* =====================================================
            BOTTOM CARDS
        ===================================================== */}

        <div className="grid md:grid-cols-3 gap-5 mt-5">

          {/* Roadmap */}
          <DashboardCard
            eyebrow="Learning path"
            title="Your roadmap"
            description={`${data.totalSteps || 0} steps designed around your ${data.careerGoal || "career"} goal.`}
            icon="↗"
            link="/roadmap"
            button="Open roadmap"
          />


          {/* Skill overview */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6">

            <p className="text-[10px] uppercase tracking-[.18em] font-black text-slate-400">
              Skill overview
            </p>

            <h2 className="text-lg font-black text-slate-900 mt-2">
              Your current position
            </h2>

            <div className="grid grid-cols-3 gap-2 mt-6">

              <SkillCount
                number={gaps.length}
                label="Gaps"
                className="bg-rose-50 text-rose-600"
              />

              <SkillCount
                number={developing.length}
                label="Growing"
                className="bg-amber-50 text-amber-600"
              />

              <SkillCount
                number={strong.length}
                label="Strong"
                className="bg-emerald-50 text-emerald-600"
              />

            </div>

            <Link
              to="/recommendations"
              className="flex items-center justify-center mt-6 px-5 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 transition"
            >
              Improve weak skills →
            </Link>

          </div>


          {/* Study plan */}
          <DashboardCard
            eyebrow="Daily momentum"
            title={`${data.dailyStudyHours || 0} hours a day`}
            description={`Your target timeline is ${data.targetTimelineMonths || "—"} months. Consistency matters more than intensity.`}
            icon="◷"
            link="/roadmap"
            button="Keep learning"
          />

        </div>


        {/* =====================================================
            FINAL MOTIVATION
        ===================================================== */}

        <div className="mt-8 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          <div className="flex items-start gap-4">

            <div className="w-12 h-12 flex-shrink-0 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-white flex items-center justify-center text-xl shadow-lg shadow-blue-500/20">
              ✦
            </div>

            <div>
              <h3 className="font-black text-slate-900">
                Your next step is already waiting.
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Small consistent progress today creates a stronger career tomorrow.
              </p>
            </div>

          </div>

          <Link
            to="/roadmap"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-950 text-white text-sm font-bold hover:bg-blue-600 transition"
          >
            Continue learning
            <span>→</span>
          </Link>

        </div>

      </main>


      {/* Existing AI assistant */}
      {CareerChat && <CareerChat />}

    </div>
  );
}


/* ============================================================
   REUSABLE COMPONENTS
============================================================ */

function StatCard({
  label,
  value,
  description,
  icon,
  iconBg,
  iconColor,
  progress,
}) {
  return (
    <div className="group bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/[0.04] transition duration-300">

      <div className="flex items-center justify-between">

        <p className="text-[10px] font-black uppercase tracking-[.15em] text-slate-400">
          {label}
        </p>

        <span
          className={`w-9 h-9 rounded-xl ${iconBg} ${iconColor} flex items-center justify-center text-sm font-black`}
        >
          {icon}
        </span>

      </div>

      <p className="text-3xl font-black text-slate-900 mt-4">
        {value}
      </p>

      {progress !== undefined && (
        <div className="h-1.5 bg-slate-100 rounded-full mt-3 overflow-hidden">

          <div
            className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full"
            style={{ width: `${progress}%` }}
          />

        </div>
      )}

      <p className="text-xs text-slate-400 mt-2">
        {description}
      </p>

    </div>
  );
}


function DashboardCard({
  eyebrow,
  title,
  description,
  icon,
  link,
  button,
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/[0.04] transition duration-300">

      <div className="flex items-start justify-between">

        <div>

          <p className="text-[10px] uppercase tracking-[.18em] font-black text-blue-600">
            {eyebrow}
          </p>

          <h2 className="text-xl font-black text-slate-900 mt-2">
            {title}
          </h2>

        </div>

        <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black">
          {icon}
        </span>

      </div>

      <p className="text-sm text-slate-500 leading-6 mt-4">
        {description}
      </p>

      <Link
        to={link}
        className="flex items-center justify-center gap-2 mt-6 px-5 py-3 rounded-xl bg-slate-950 text-white text-sm font-bold hover:bg-blue-600 transition"
      >
        {button}
        <span>→</span>
      </Link>

    </div>
  );
}


function SkillCount({
  number,
  label,
  className,
}) {
  return (
    <div
      className={`rounded-xl p-3 text-center ${className}`}
    >
      <p className="text-xl font-black">
        {number}
      </p>

      <p className="text-[10px] font-bold mt-1 opacity-70">
        {label}
      </p>
    </div>
  );
}
