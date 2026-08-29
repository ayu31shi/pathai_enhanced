
import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#fafbff] text-slate-900 overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative min-h-[calc(100vh-72px)] flex items-center">

        {/* Background */}
        <div className="absolute inset-0 pointer-events-none">

          <div className="absolute -top-32 left-[18%] w-[600px] h-[600px] rounded-full bg-blue-200/30 blur-[120px]" />

          <div className="absolute top-[25%] right-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-200/25 blur-[120px]" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "radial-gradient(#2563eb 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

        </div>


        <div className="relative max-w-7xl mx-auto w-full px-5 sm:px-6 py-20 lg:py-24">

          <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-14 xl:gap-20 items-center">


            {/* ================= LEFT ================= */}

            <div className="max-w-2xl">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-blue-100 shadow-sm mb-7">

                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-600 text-white text-[10px]">
                  ✦
                </span>

                <span className="text-xs font-semibold text-slate-600">
                  AI-powered career intelligence
                </span>

                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />

              </div>


              {/* Heading */}
              <h1 className="text-[48px] sm:text-[60px] lg:text-[68px] xl:text-[76px] leading-[0.98] tracking-[-0.055em] font-black text-slate-950">

                Don't just
                <br />

                <span className="relative inline-block">

                  <span className="relative z-10 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                    learn.
                  </span>

                  <span className="absolute left-0 bottom-1 w-full h-3 bg-blue-100/70 -z-0 rounded-full rotate-[-2deg]" />

                </span>

                <br />

                <span className="text-slate-800">
                  build your future.
                </span>

              </h1>


              {/* Description */}
              <p className="mt-7 text-base sm:text-lg text-slate-500 leading-8 max-w-xl">

                PATHAI turns your career goal into a personalized plan —
                showing you{" "}
                <span className="font-semibold text-slate-700">
                  what to learn, what to build, and what to do next.
                </span>

              </p>


              {/* Buttons */}
              <div className="mt-9 flex flex-col sm:flex-row gap-3">

                <Link
                  to="/signup"
                  className="group relative inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-slate-950 text-white text-sm font-bold overflow-hidden shadow-xl shadow-slate-900/10 hover:shadow-blue-500/20 transition"
                >

                  <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />

                  <span className="relative">
                    Create my career path
                  </span>

                  <span className="relative group-hover:translate-x-1 transition">
                    →
                  </span>

                </Link>


                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-bold hover:border-blue-200 hover:text-blue-600 hover:shadow-lg hover:shadow-blue-900/5 transition"
                >
                  See how it works
                  <span className="text-xs">↗</span>
                </Link>

              </div>


              {/* Mini stats */}
              <div className="mt-9 flex flex-wrap items-center gap-6">

                <MiniStat value="01" text="Career goal" />
                <Divider />
                <MiniStat value="02" text="Skill analysis" />
                <Divider />
                <MiniStat value="03" text="Personal roadmap" />

              </div>

            </div>


            {/* ================= RIGHT PRODUCT VISUAL ================= */}

            <div className="relative flex justify-center lg:justify-end">

              {/* Glow */}
              <div className="absolute w-[420px] h-[420px] rounded-full bg-blue-300/20 blur-[100px]" />


              {/* Main card */}
              <div className="relative w-full max-w-[500px]">

                {/* Floating AI bubble */}
                <div className="absolute -top-7 -right-2 sm:-right-8 z-20">

                  <div className="flex items-center gap-3 bg-white/95 backdrop-blur border border-white shadow-2xl shadow-slate-900/10 rounded-2xl px-4 py-3">

                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center text-lg shadow-lg">
                      ✦
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                        PATHAI AI
                      </p>

                      <p className="text-sm font-bold text-slate-900">
                        Your career copilot
                      </p>
                    </div>

                  </div>

                </div>


                {/* Dashboard */}
                <div className="relative rounded-[28px] bg-white border border-slate-200/80 shadow-[0_30px_80px_-25px_rgba(15,23,42,.25)] overflow-hidden">

                  {/* Browser */}
                  <div className="h-12 border-b border-slate-100 flex items-center px-5">

                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    </div>

                    <div className="mx-auto hidden sm:block w-40 h-5 rounded-md bg-slate-50" />

                  </div>


                  <div className="p-5 sm:p-7">

                    {/* Header */}
                    <div className="flex items-center justify-between mb-7">

                      <div>

                        <p className="text-[10px] font-bold tracking-[.16em] text-slate-400 uppercase">
                          Your career path
                        </p>

                        <h3 className="mt-1 text-xl font-black tracking-tight">
                          Full Stack Developer
                        </h3>

                      </div>

                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white font-black shadow-lg shadow-blue-500/20">
                        P
                      </div>

                    </div>


                    {/* Progress card */}
                    <div className="rounded-2xl bg-slate-950 p-5 text-white">

                      <div className="flex items-end justify-between">

                        <div>

                          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                            Career readiness
                          </p>

                          <p className="text-4xl font-black mt-1">
                            72<span className="text-xl text-slate-500">%</span>
                          </p>

                        </div>

                        <div className="text-right">

                          <p className="text-xs text-emerald-400 font-bold">
                            ↑ 12%
                          </p>

                          <p className="text-[10px] text-slate-500">
                            this month
                          </p>

                        </div>

                      </div>


                      <div className="mt-5 h-2 rounded-full bg-white/10 overflow-hidden">

                        <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />

                      </div>

                    </div>


                    {/* Skills */}
                    <div className="mt-5">

                      <div className="flex items-center justify-between mb-4">

                        <h4 className="font-bold text-sm">
                          Skill intelligence
                        </h4>

                        <span className="text-[11px] font-semibold text-blue-600">
                          6 skills tracked
                        </span>

                      </div>


                      <Skill
                        name="React.js"
                        level="Strong"
                        progress="90%"
                      />

                      <Skill
                        name="Node.js"
                        level="Good"
                        progress="72%"
                      />

                      <Skill
                        name="System Design"
                        level="Focus"
                        progress="46%"
                      />

                    </div>


                    {/* AI recommendation */}
                    <div className="mt-5 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-4">

                      <div className="flex gap-3">

                        <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-blue-600 font-bold">
                          ✦
                        </div>

                        <div>

                          <p className="text-[10px] font-bold tracking-wider text-blue-600 uppercase">
                            AI recommendation
                          </p>

                          <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-700 leading-5">
                            Master Node.js APIs next to close your biggest
                            skill gap.
                          </p>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>


                {/* Floating progress */}
                <div className="absolute -bottom-6 -left-3 sm:-left-10 bg-white border border-slate-200 rounded-2xl shadow-xl px-4 py-3">

                  <div className="flex items-center gap-3">

                    <div className="relative w-10 h-10">

                      <div className="w-10 h-10 rounded-full border-4 border-slate-100" />

                      <div className="absolute inset-0 w-10 h-10 rounded-full border-4 border-blue-600 border-l-transparent border-b-transparent rotate-[-35deg]" />

                      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black">
                        8
                      </span>

                    </div>

                    <div>

                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        Streak
                      </p>

                      <p className="text-sm font-black">
                        8 days 🔥
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= TRUST BAR ================= */}

      <section className="border-y border-slate-100 bg-white">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-7">

          <div className="flex flex-col md:flex-row items-center justify-between gap-5">

            <p className="text-xs font-bold uppercase tracking-[.18em] text-slate-400">
              One platform. Your complete career journey.
            </p>

            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">

              <TrustItem icon="◎" text="Skill Intelligence" />
              <TrustItem icon="↗" text="Personal Roadmaps" />
              <TrustItem icon="✦" text="AI Guidance" />
              <TrustItem icon="◈" text="Progress Tracking" />

            </div>

          </div>

        </div>

      </section>


      {/* ================= FEATURES ================= */}

      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-24">

        <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-16 items-start">

          <div className="lg:sticky lg:top-28">

            <p className="text-xs font-black uppercase tracking-[.2em] text-blue-600">
              Why PATHAI
            </p>

            <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-[-.04em] leading-tight">
              Career growth,
              <br />
              without the guesswork.
            </h2>

            <p className="mt-5 text-slate-500 leading-7 max-w-md">
              Stop jumping between random courses and tutorials. PATHAI
              connects your goal, skills, learning and progress in one place.
            </p>

            <Link
              to="/signup"
              className="inline-flex items-center gap-2 mt-7 text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              Start building your path
              <span>→</span>
            </Link>

          </div>


          <div className="grid sm:grid-cols-2 gap-5">

            <Feature
              number="01"
              icon="◎"
              title="Know your gaps"
              text="Understand which skills you already have and which ones need attention."
            />

            <Feature
              number="02"
              icon="↗"
              title="Get your roadmap"
              text="Follow a structured learning path designed around your target career."
            />

            <Feature
              number="03"
              icon="✦"
              title="Ask your AI copilot"
              text="Get personalized answers about learning, projects, interviews and career decisions."
            />

            <Feature
              number="04"
              icon="◈"
              title="See your progress"
              text="Track your assessments, roadmap completion and overall career readiness."
            />

          </div>

        </div>

      </section>


      {/* ================= FINAL CTA ================= */}

      <section className="px-5 sm:px-6 pb-20">

        <div className="relative max-w-7xl mx-auto rounded-[32px] overflow-hidden bg-slate-950">

          <div className="absolute w-96 h-96 rounded-full bg-blue-600/30 blur-[100px] -top-40 -left-20" />

          <div className="absolute w-96 h-96 rounded-full bg-cyan-500/20 blur-[100px] -bottom-40 right-0" />

          <div className="relative px-6 sm:px-12 py-16 sm:py-20 text-center">

            <p className="text-xs font-bold uppercase tracking-[.2em] text-blue-300">
              Your next move starts here
            </p>

            <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight text-white">
              Know where you're going.
              <br />
              Know what to do next.
            </h2>

            <p className="mt-5 max-w-xl mx-auto text-sm sm:text-base text-slate-400 leading-7">
              Build your personalized career path with PATHAI and turn
              uncertainty into a clear plan.
            </p>

            <Link
              to="/signup"
              className="inline-flex items-center gap-3 mt-8 px-7 py-3.5 rounded-xl bg-white text-slate-950 text-sm font-bold hover:bg-blue-50 transition shadow-xl"
            >
              Create my PATHAI
              <span>→</span>
            </Link>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="border-t border-slate-200 bg-white">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-8">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

            <div className="flex items-center gap-2">

              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white text-sm font-black">
                P
              </div>

              <span className="font-black tracking-tight">
                PATH<span className="text-blue-600">AI</span>
              </span>

            </div>

            <p className="text-xs text-slate-400">
              Career intelligence, built for your future.
            </p>

          </div>

        </div>

      </footer>

    </div>
  );
}


/* ================= COMPONENTS ================= */

function MiniStat({ value, text }) {
  return (
    <div className="flex items-center gap-2">

      <span className="text-xs font-black text-slate-900">
        {value}
      </span>

      <span className="text-xs text-slate-400">
        {text}
      </span>

    </div>
  );
}


function Divider() {
  return (
    <span className="hidden sm:block w-px h-4 bg-slate-200" />
  );
}


function TrustItem({ icon, text }) {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">

      <span className="text-blue-500">
        {icon}
      </span>

      {text}

    </div>
  );
}


function Skill({ name, level, progress }) {
  return (
    <div className="mb-4 last:mb-0">

      <div className="flex items-center justify-between mb-2">

        <span className="text-xs font-semibold text-slate-700">
          {name}
        </span>

        <span className="text-[10px] font-semibold text-slate-400">
          {level}
        </span>

      </div>

      <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">

        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"
          style={{ width: progress }}
        />

      </div>

    </div>
  );
}


function Feature({ number, icon, title, text }) {
  return (
    <div className="group relative p-7 rounded-3xl bg-white border border-slate-200 hover:border-blue-200 hover:shadow-[0_20px_50px_-20px_rgba(37,99,235,.2)] transition duration-300">

      <div className="flex items-center justify-between">

        <div className="w-11 h-11 rounded-xl bg-slate-50 group-hover:bg-blue-50 flex items-center justify-center text-blue-600 text-lg font-bold transition">
          {icon}
        </div>

        <span className="text-xs font-black text-slate-200 group-hover:text-blue-100 transition">
          {number}
        </span>

      </div>

      <h3 className="mt-6 text-lg font-black text-slate-900">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-500 leading-6">
        {text}
      </p>

    </div>
  );
}
