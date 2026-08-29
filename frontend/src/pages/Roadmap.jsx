
import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function Roadmap() {
  const [roadmap, setRoadmap] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  const load = () => {
    setLoading(true);

    api
      .get("/roadmap")
      .then(({ data }) => setRoadmap(data.roadmap))
      .catch((err) =>
        setError(
          err.response?.data?.message || "Could not load roadmap."
        )
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const toggleStep = async (order) => {
    try {
      setUpdating(order);

      const { data } = await api.patch(
        `/roadmap/${order}/toggle`
      );

      setRoadmap(data.roadmap);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not update this step."
      );
    } finally {
      setUpdating(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-72px)] bg-[#f7f9fc] flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-14 h-14 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-blue-100" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 animate-spin" />
          </div>

          <p className="mt-5 text-sm font-medium text-slate-500">
            Building your roadmap...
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
            Roadmap unavailable
          </h2>

          <p className="text-sm text-slate-500 mt-2">
            {error}
          </p>

          <button
            onClick={load}
            className="mt-6 px-6 py-3 rounded-xl bg-slate-950 text-white text-sm font-bold hover:bg-blue-600 transition"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (!roadmap || !roadmap.steps) {
    return null;
  }

  const steps = roadmap.steps;

  const completed = steps.filter(
    (step) => step.completed
  ).length;

  const total = steps.length;

  const pct = total
    ? Math.round((completed / total) * 100)
    : 0;

  const currentStep =
    steps.findIndex((step) => !step.completed);

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[#f7f9fc]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-slate-950 text-white">

        <div className="absolute inset-0 pointer-events-none">

          <div className="absolute -top-40 right-[5%] w-[450px] h-[450px] rounded-full bg-blue-600/20 blur-[110px]" />

          <div className="absolute -bottom-60 left-[10%] w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[100px]" />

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

          <div className="max-w-4xl">

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.06]">

              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />

              <span className="text-[10px] font-black uppercase tracking-[.18em] text-blue-200">
                Personalized learning path
              </span>

            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-.035em] mt-5">
              Your path to becoming a{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                {roadmap.career}
              </span>
            </h1>

            <p className="text-slate-400 text-sm sm:text-base leading-7 mt-4 max-w-2xl">
              A focused step-by-step learning journey designed to
              help you build the skills needed for your career goal.
            </p>

          </div>

        </div>
      </section>


      {/* =====================================================
          CONTENT
      ===================================================== */}

      <main className="max-w-5xl mx-auto px-5 sm:px-6 py-8">


        {/* =====================================================
            PROGRESS CARD
        ===================================================== */}

        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-sm">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

            <div>

              <p className="text-[10px] uppercase tracking-[.18em] font-black text-blue-600">
                Your progress
              </p>

              <h2 className="text-2xl font-black text-slate-900 mt-2">
                {completed} of {total} steps completed
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Keep going. Every completed step moves you closer.
              </p>

            </div>

            <div className="flex items-center gap-3">

              <div className="text-right">

                <p className="text-3xl font-black text-slate-900">
                  {pct}%
                </p>

                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Complete
                </p>

              </div>

            </div>

          </div>


          <div className="mt-7">

            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">

              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 transition-all duration-700"
                style={{
                  width: `${pct}%`,
                }}
              />

            </div>

          </div>

        </div>


        {/* =====================================================
            CURRENT FOCUS
        ===================================================== */}

        {currentStep !== -1 && steps[currentStep] && (
          <div className="mt-5 relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 sm:p-7">

            <div className="absolute -right-20 -top-20 w-60 h-60 rounded-full bg-white/10 blur-3xl" />

            <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

              <div>

                <div className="flex items-center gap-2">

                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />

                  <span className="text-[10px] uppercase tracking-[.18em] font-black text-blue-100">
                    Current focus
                  </span>

                </div>

                <h2 className="text-xl sm:text-2xl font-black mt-2">
                  {steps[currentStep].title}
                </h2>

                <p className="text-sm text-blue-100/80 mt-2 max-w-xl">
                  {steps[currentStep].description}
                </p>

              </div>

              <button
                onClick={() =>
                  toggleStep(steps[currentStep].order)
                }
                disabled={updating === steps[currentStep].order}
                className="shrink-0 px-5 py-3 rounded-xl bg-white text-blue-700 text-sm font-black hover:bg-blue-50 transition disabled:opacity-60"
              >
                {updating === steps[currentStep].order
                  ? "Updating..."
                  : "Mark complete →"}
              </button>

            </div>

          </div>
        )}


        {/* =====================================================
            ROADMAP HEADER
        ===================================================== */}

        <div className="flex items-end justify-between mt-10 mb-6">

          <div>

            <p className="text-[10px] uppercase tracking-[.18em] font-black text-slate-400">
              Learning journey
            </p>

            <h2 className="text-2xl font-black text-slate-900 mt-1">
              Your roadmap
            </h2>

          </div>

          <span className="hidden sm:block text-xs font-semibold text-slate-400">
            {total} milestones
          </span>

        </div>


        {/* =====================================================
            TIMELINE
        ===================================================== */}

        <div className="relative">

          {/* Vertical line */}

          <div className="absolute left-[23px] top-6 bottom-6 w-px bg-slate-200" />

          <div className="space-y-5">

            {steps.map((step, index) => {

              const isCompleted = step.completed;

              const isCurrent =
                index === currentStep;

              const isUpcoming =
                !isCompleted && !isCurrent;

              return (
                <div
                  key={step.order}
                  className="relative flex gap-4 sm:gap-6"
                >

                  {/* =================================================
                      STEP INDICATOR
                  ================================================= */}

                  <div className="relative z-10 shrink-0">

                    <div
                      className={`
                        w-12 h-12 rounded-2xl flex items-center justify-center
                        font-black text-sm border-4 border-[#f7f9fc]
                        transition
                        ${
                          isCompleted
                            ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                            : isCurrent
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                            : "bg-white text-slate-400 border-slate-100 shadow-sm"
                        }
                      `}
                    >
                      {isCompleted ? "✓" : index + 1}
                    </div>

                  </div>


                  {/* =================================================
                      STEP CARD
                  ================================================= */}

                  <div
                    className={`
                      flex-1 rounded-3xl border p-5 sm:p-6 transition-all duration-300
                      ${
                        isCurrent
                          ? "bg-white border-blue-200 shadow-xl shadow-blue-900/[0.06]"
                          : isCompleted
                          ? "bg-white/80 border-slate-200"
                          : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/[0.03]"
                      }
                    `}
                  >

                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">

                      <div className="flex-1">

                        <div className="flex flex-wrap items-center gap-2">

                          <span
                            className={`
                              text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full
                              ${
                                isCompleted
                                  ? "bg-emerald-50 text-emerald-600"
                                  : isCurrent
                                  ? "bg-blue-50 text-blue-600"
                                  : "bg-slate-100 text-slate-500"
                              }
                            `}
                          >
                            {isCompleted
                              ? "Completed"
                              : isCurrent
                              ? "Current"
                              : "Upcoming"}
                          </span>

                          <span className="text-[10px] font-bold text-slate-400">
                            STEP {String(index + 1).padStart(2, "0")}
                          </span>

                        </div>


                        <h3
                          className={`
                            text-lg sm:text-xl font-black mt-3
                            ${
                              isCompleted
                                ? "text-slate-500"
                                : "text-slate-900"
                            }
                          `}
                        >
                          {step.title}
                        </h3>


                        <p
                          className={`
                            text-sm leading-6 mt-2
                            ${
                              isCompleted
                                ? "text-slate-400"
                                : "text-slate-500"
                            }
                          `}
                        >
                          {step.description}
                        </p>

                      </div>


                      {/* =================================================
                          ACTION
                      ================================================= */}

                      <button
                        onClick={() => toggleStep(step.order)}
                        disabled={updating === step.order}
                        className={`
                          shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold border transition
                          ${
                            isCompleted
                              ? "border-slate-200 text-slate-500 hover:bg-slate-50"
                              : isCurrent
                              ? "border-blue-600 bg-blue-600 text-white hover:bg-blue-700"
                              : "border-slate-200 text-slate-600 hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50"
                          }
                          disabled:opacity-50
                        `}
                      >
                        {updating === step.order
                          ? "Updating..."
                          : isCompleted
                          ? "Mark incomplete"
                          : "Mark complete"}
                      </button>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

        </div>


        {/* =====================================================
            COMPLETION CARD
        ===================================================== */}

        {pct === 100 && (
          <div className="relative overflow-hidden mt-8 rounded-3xl bg-slate-950 text-white p-8 text-center">

            <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-blue-600/20 blur-[80px]" />

            <div className="relative">

              <div className="text-4xl">
                🎉
              </div>

              <h2 className="text-2xl font-black mt-4">
                Roadmap complete!
              </h2>

              <p className="text-sm text-slate-400 mt-2 max-w-lg mx-auto">
                You've completed every milestone on your PATHAI learning
                journey. Now turn those skills into real projects and
                interview-ready experience.
              </p>

            </div>

          </div>
        )}

      </main>

    </div>
  );
}
