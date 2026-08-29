
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

const CATEGORY = {
  course: {
    label: "COURSE",
    icon: "📘",
    color: "blue",
  },
  practice: {
    label: "PRACTICE",
    icon: "🛠",
    color: "amber",
  },
  project: {
    label: "PROJECT",
    icon: "🚀",
    color: "emerald",
  },
};

export default function Recommendations() {
  const [career, setCareer] = useState("");
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");

  const loadRecommendations = () => {
    setLoading(true);
    setError("");

    api
      .get("/recommendations")
      .then(({ data }) => {
        setCareer(data.career || "");
        setItems(data.recommendations || []);
      })
      .catch((err) =>
        setError(
          err.response?.data?.message ||
            "Could not load recommendations."
        )
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadRecommendations();
  }, []);

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return items;

    return items.filter(
      (item) => item.category === activeFilter
    );
  }, [items, activeFilter]);

  const courseCount = items.filter(
    (item) => item.category === "course"
  ).length;

  const practiceCount = items.filter(
    (item) => item.category === "practice"
  ).length;

  const projectCount = items.filter(
    (item) => item.category === "project"
  ).length;

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-72px)] bg-[#f7f9fc] flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-14 h-14 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-blue-100" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 animate-spin" />
          </div>

          <p className="mt-5 text-sm font-semibold text-slate-500">
            Analyzing your skill gaps...
          </p>

          <p className="text-xs text-slate-400 mt-1">
            Finding resources that match your career goal
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[calc(100vh-72px)] bg-[#f7f9fc] flex items-center justify-center px-5">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-xl shadow-slate-900/5">

          <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center text-xl font-black">
            !
          </div>

          <h2 className="text-xl font-black text-slate-900 mt-5">
            Recommendations unavailable
          </h2>

          <p className="text-sm text-slate-500 mt-2">
            {error}
          </p>

          <button
            onClick={loadRecommendations}
            className="mt-6 px-6 py-3 rounded-xl bg-slate-950 text-white text-sm font-bold hover:bg-blue-600 transition"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[#f7f9fc]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-slate-950 text-white">

        <div className="absolute inset-0 pointer-events-none">

          <div className="absolute -top-44 right-[5%] w-[480px] h-[480px] rounded-full bg-blue-600/20 blur-[120px]" />

          <div className="absolute -bottom-48 left-[5%] w-[420px] h-[420px] rounded-full bg-cyan-500/10 blur-[110px]" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 py-11 lg:py-14">

          <div className="max-w-4xl">

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.06]">

              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />

              <span className="text-[10px] font-black uppercase tracking-[.18em] text-blue-200">
                Personalized intelligence
              </span>

            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-.035em] mt-5">
              Recommendations built{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                for you.
              </span>
            </h1>

            <p className="text-slate-400 text-sm sm:text-base leading-7 mt-4 max-w-2xl">
              PATHAI analyzes your career goal and skill gaps to
              suggest the resources, practice and projects that
              can move you forward.
            </p>

            <div className="flex flex-wrap items-center gap-2 mt-5">

              <span className="px-3 py-1.5 rounded-full bg-white/[0.07] border border-white/10 text-xs text-slate-300">
                Career goal:
                <span className="font-bold text-white ml-1">
                  {career}
                </span>
              </span>

              <span className="px-3 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/10 text-xs text-emerald-300">
                {items.length} personalized recommendations
              </span>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          CONTENT
      ===================================================== */}

      <main className="max-w-6xl mx-auto px-5 sm:px-6 py-8">


        {/* =====================================================
            SUMMARY CARDS
        ===================================================== */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

          <SummaryCard
            label="All resources"
            value={items.length}
            active={activeFilter === "all"}
            onClick={() => setActiveFilter("all")}
          />

          <SummaryCard
            label="Courses"
            value={courseCount}
            active={activeFilter === "course"}
            onClick={() => setActiveFilter("course")}
          />

          <SummaryCard
            label="Practice"
            value={practiceCount}
            active={activeFilter === "practice"}
            onClick={() => setActiveFilter("practice")}
          />

          <SummaryCard
            label="Projects"
            value={projectCount}
            active={activeFilter === "project"}
            onClick={() => setActiveFilter("project")}
          />

        </div>


        {/* =====================================================
            SECTION HEADER
        ===================================================== */}

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mt-11 mb-6">

          <div>

            <p className="text-[10px] uppercase tracking-[.18em] font-black text-blue-600">
              Your learning queue
            </p>

            <h2 className="text-2xl font-black text-slate-900 mt-1">
              What should you work on?
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Start with the recommendations most relevant to your gaps.
            </p>

          </div>


          <div className="flex items-center gap-2">

            {["all", "course", "practice", "project"].map(
              (filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`
                    px-3 py-2 rounded-xl text-xs font-bold capitalize transition
                    ${
                      activeFilter === filter
                        ? "bg-slate-950 text-white"
                        : "bg-white border border-slate-200 text-slate-500 hover:border-slate-300"
                    }
                  `}
                >
                  {filter}
                </button>
              )
            )}

          </div>

        </div>


        {/* =====================================================
            EMPTY STATE
        ===================================================== */}

        {filteredItems.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center">

            <div className="text-4xl">
              🔎
            </div>

            <h3 className="text-lg font-black text-slate-900 mt-4">
              No recommendations in this category
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Try another category to see more resources.
            </p>

          </div>
        )}


        {/* =====================================================
            RECOMMENDATION GRID
        ===================================================== */}

        <div className="grid md:grid-cols-2 gap-5">

          {filteredItems.map((item, index) => {

            const category =
              CATEGORY[item.category] || {
                label: "RESOURCE",
                icon: "✨",
                color: "blue",
              };

            const isCourse = item.category === "course";
            const isPractice = item.category === "practice";
            const isProject = item.category === "project";

            return (
              <article
                key={`${item.title}-${index}`}
                className="group bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:shadow-slate-900/[0.05] hover:-translate-y-0.5 transition-all duration-300"
              >

                {/* Top row */}

                <div className="flex items-start justify-between gap-4">

                  <div
                    className={`
                      w-12 h-12 rounded-2xl flex items-center justify-center text-xl
                      ${
                        isCourse
                          ? "bg-blue-50"
                          : isPractice
                          ? "bg-amber-50"
                          : isProject
                          ? "bg-emerald-50"
                          : "bg-slate-100"
                      }
                    `}
                  >
                    {category.icon}
                  </div>


                  <span
                    className={`
                      text-[9px] font-black tracking-[.14em] px-2.5 py-1.5 rounded-full
                      ${
                        isCourse
                          ? "bg-blue-50 text-blue-600"
                          : isPractice
                          ? "bg-amber-50 text-amber-600"
                          : isProject
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-slate-100 text-slate-500"
                      }
                    `}
                  >
                    {category.label}
                  </span>

                </div>


                {/* Skill */}

                <div className="mt-5">

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-[10px] font-bold text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {item.skill}
                  </span>

                </div>


                {/* Title */}

                <h3 className="text-lg font-black text-slate-900 leading-snug mt-4">

                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-blue-600 transition"
                    >
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}

                </h3>


                {/* Why */}

                <div className="mt-5 p-4 rounded-2xl bg-slate-50 border border-slate-100">

                  <p className="text-[9px] uppercase tracking-[.16em] font-black text-slate-400">
                    Why PATHAI recommends this
                  </p>

                  <p className="text-sm leading-6 text-slate-600 mt-1.5">
                    {item.reason}
                  </p>

                </div>


                {/* Footer */}

                <div className="flex items-center justify-between gap-3 mt-5 pt-4 border-t border-slate-100">

                  <span className="text-xs text-slate-400 font-medium">
                    Personalized for your profile
                  </span>

                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950 text-white text-xs font-bold hover:bg-blue-600 transition"
                    >
                      Explore
                      <span className="group-hover/link:translate-x-1 transition">
                        ↗
                      </span>
                    </a>
                  ) : (
                    <span className="px-4 py-2 rounded-xl bg-slate-100 text-slate-500 text-xs font-bold">
                      Start learning
                    </span>
                  )}

                </div>

              </article>
            );
          })}

        </div>


        {/* =====================================================
            BOTTOM CTA
        ===================================================== */}

        <section className="relative overflow-hidden mt-10 rounded-3xl bg-slate-950 text-white p-7 sm:p-9">

          <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-blue-600/20 blur-[90px]" />

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            <div>

              <div className="inline-flex items-center gap-2 text-blue-300 text-[10px] font-black uppercase tracking-[.18em]">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                Keep building
              </div>

              <h2 className="text-xl sm:text-2xl font-black mt-2">
                Turn recommendations into progress.
              </h2>

              <p className="text-sm text-slate-400 mt-2 max-w-xl">
                Follow your roadmap, complete milestones and
                continuously improve your skills.
              </p>

            </div>

            <Link
              to="/roadmap"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-950 text-sm font-black hover:bg-blue-50 transition"
            >
              Open roadmap
              <span>→</span>
            </Link>

          </div>

        </section>

      </main>

    </div>
  );
}


/* =============================================================
   SUMMARY CARD
============================================================= */

function SummaryCard({
  label,
  value,
  active,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className={`
        text-left bg-white rounded-2xl p-5 border transition-all
        ${
          active
            ? "border-blue-200 shadow-lg shadow-blue-900/[0.05]"
            : "border-slate-200 hover:border-slate-300"
        }
      `}
    >

      <p className="text-[10px] uppercase tracking-[.14em] font-black text-slate-400">
        {label}
      </p>

      <div className="flex items-end justify-between mt-2">

        <span className="text-2xl font-black text-slate-900">
          {value}
        </span>

        <span
          className={`
            text-xs font-bold
            ${
              active
                ? "text-blue-600"
                : "text-slate-300"
            }
          `}
        >
          {active ? "●" : "○"}
        </span>

      </div>

    </button>
  );
}
