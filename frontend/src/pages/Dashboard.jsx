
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
      .catch((err) =>
        setError(
          err.response?.data?.message ||
          "Could not load dashboard."
        )
      )
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-slate-500">
        Loading dashboard…
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <p className="text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-4 py-3 inline-block">
          {error}
        </p>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  if (!data.profileCompleted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center card">
        <p className="text-slate-600 mb-4">
          {data.message}
        </p>

        <Link
          to="/profile"
          className="btn-primary"
        >
          Complete your profile
        </Link>
      </div>
    );
  }

  const gaps = (data.skills || []).filter(
    (s) => s.status === "gap"
  );

  const developing = (data.skills || []).filter(
    (s) => s.status === "developing"
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">

      {/* ================= HEADER ================= */}

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900">
          Welcome back, {data.name?.split(" ")[0]} 👋
        </h1>

        <p className="text-slate-500">
          Career goal:{" "}
          <span className="font-semibold text-navy-900">
            {data.careerGoal}
          </span>
        </p>
      </div>


      {/* ================= STATS ================= */}

      <div className="grid sm:grid-cols-3 gap-5 mb-8">

        <div className="card">
          <p className="text-sm text-slate-500 mb-1">
            Roadmap progress
          </p>

          <p className="text-3xl font-extrabold text-brand-blue">
            {data.roadmapProgress}%
          </p>

          <p className="text-xs text-slate-400 mt-1">
            {data.completedSteps}/{data.totalSteps} steps completed
          </p>
        </div>


        <div className="card">
          <p className="text-sm text-slate-500 mb-1">
            Latest assessment score
          </p>

          <p className="text-3xl font-extrabold text-brand-teal">
            {data.latestAssessmentScore !== null
              ? `${data.latestAssessmentScore}%`
              : "—"}
          </p>

          <p className="text-xs text-slate-400 mt-1">
            {data.latestAssessmentScore !== null
              ? "Nice work!"
              : "Not taken yet"}
          </p>
        </div>


        <div className="card">
          <p className="text-sm text-slate-500 mb-1">
            Recommended next action
          </p>

          <p className="text-base font-semibold text-navy-900">
            {data.nextAction}
          </p>
        </div>

      </div>


      {/* ================= MAIN DASHBOARD ================= */}

      <div className="grid md:grid-cols-2 gap-6">

        {/* SKILLS */}

        <div className="card">

          <div className="flex items-center justify-between mb-4">

            <h2 className="font-semibold text-navy-900">
              Skill levels
            </h2>

            <span className="text-xs text-slate-400">
              {data.dailyStudyHours}h/day ·{" "}
              {data.targetTimelineMonths}mo target
            </span>

          </div>

          <div className="space-y-4">

            {(data.skills || []).map((s) => (
              <SkillBar
                key={s.name}
                {...s}
              />
            ))}

          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="space-y-6">

          {/* SKILL GAP */}

          <div className="card">

            <h2 className="font-semibold text-navy-900 mb-3">
              Skill gap summary
            </h2>

            <p className="text-sm text-slate-600 mb-2">

              <span className="font-semibold text-rose-600">
                {gaps.length}
              </span>{" "}
              gap{gaps.length !== 1 ? "s" : ""},{" "}

              <span className="font-semibold text-amber-600">
                {developing.length}
              </span>{" "}
              developing

            </p>

            <p className="text-sm text-slate-500 mb-4">
              Priority skill:{" "}
              <span className="font-semibold text-navy-900">
                {data.prioritySkill}
              </span>
            </p>

            <Link
              to="/recommendations"
              className="btn-secondary w-full"
            >
              View recommendations
            </Link>

          </div>


          {/* ROADMAP */}

          <div className="card">

            <h2 className="font-semibold text-navy-900 mb-3">
              Your roadmap
            </h2>

            <p className="text-sm text-slate-500 mb-4">
              {data.totalSteps} steps toward{" "}
              {data.careerGoal}.
            </p>

            <Link
              to="/roadmap"
              className="btn-primary w-full"
            >
              Open roadmap
            </Link>

          </div>

        </div>

      </div>


      {/* ================= AI CAREER ASSISTANT ================= */}

      <div className="mt-10">

        <div className="mb-4">

          <h2 className="text-xl font-bold text-navy-900">
            Your AI Career Assistant 🤖
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Ask PATHAI about your skills, roadmap, projects,
            interviews, or what you should learn next.
          </p>

        </div>

        <CareerChat />

      </div>

    </div>
  );
}
