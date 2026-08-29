import React from "react";
import { Link } from "react-router-dom";

const FEATURES = [
  { title: "Skill Gap Analysis", desc: "See exactly which skills you already have, which are developing, and which are true gaps for your target career.", icon: "🎯" },
  { title: "Personalized Roadmap", desc: "A step-by-step path built from your own assessment results — not a generic course list.", icon: "🗺️" },
  { title: "Smart Recommendations", desc: "Courses, practice tasks and projects picked for your gaps, each with a clear reason why.", icon: "✨" },
  { title: "Progress Tracking", desc: "Mark roadmap steps complete and watch your dashboard update in real time.", icon: "📈" }
];

const STEPS = [
  { n: "01", title: "Tell us your goal", desc: "Share your career goal, current skills and how much time you can study." },
  { n: "02", title: "Take a quick assessment", desc: "A short, career-specific quiz estimates your real skill levels." },
  { n: "03", title: "Get your roadmap", desc: "PathAI analyzes your gaps and builds a personalized learning path." },
  { n: "04", title: "Learn & track progress", desc: "Follow recommended resources and check off roadmap steps as you grow." }
];

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-gradient text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block text-xs font-semibold tracking-wide uppercase bg-white/10 text-teal-200 px-3 py-1 rounded-full mb-5">
              AI-Powered Learning Paths
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
              Your career goal.<br /> Your personalized path.
            </h1>
            <p className="text-slate-200 text-lg mb-8 max-w-md">
              PathAI turns your career goal and current skills into a clear, step-by-step
              learning roadmap — with the right resources at the right time.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/signup" className="btn-primary !px-6 !py-3 text-base">Get Started Free</Link>
              <a href="#how-it-works" className="btn-secondary !bg-white/10 !text-white !border-white/20 !px-6 !py-3 text-base hover:!bg-white/20">
                How it works
              </a>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur">
            <div className="bg-white rounded-xl p-5 text-navy-900 shadow-xl">
              <p className="text-xs font-semibold text-slate-400 mb-3">SAMPLE ROADMAP · Full Stack Developer</p>
              {["JavaScript", "React", "Node.js", "MongoDB", "Full Stack Project"].map((s, i) => (
                <div key={s} className="flex items-center gap-3 py-2 border-b last:border-0 border-slate-100">
                  <span className="w-6 h-6 rounded-full bg-brand-teal/10 text-brand-teal text-xs font-bold flex items-center justify-center">{i + 1}</span>
                  <span className="text-sm font-medium">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What is PathAI */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-4">What is PathAI?</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          PathAI is a learning-path recommender that replaces generic "top 10 courses" lists
          with a plan built around <span className="font-semibold text-navy-900">you</span> —
          your goal, your current skills, and a short assessment that measures where you
          actually stand today.
        </p>
      </section>

      {/* Features */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 text-center mb-10">Everything you need to learn with direction</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f) => (
              <div key={f.title} className="card hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-navy-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 text-center mb-10">How PathAI works</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((s) => (
            <div key={s.n} className="relative card">
              <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-brand-blue to-brand-teal">{s.n}</span>
              <h3 className="font-semibold text-navy-900 mt-2 mb-2">{s.title}</h3>
              <p className="text-sm text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to see your learning path?</h2>
          <p className="text-slate-200 mb-8">It takes less than 5 minutes to get your first personalized roadmap.</p>
          <Link to="/signup" className="btn-primary !px-8 !py-3 text-base">Get Started</Link>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} PathAI. Built for learners, by learners.
      </footer>
    </div>
  );
}
