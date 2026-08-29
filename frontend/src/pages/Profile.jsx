
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [careers, setCareers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: user?.name || "",
    careerGoal: user?.careerGoal || "",
    experienceLevel: user?.experienceLevel || "Beginner",
    currentSkills: (user?.currentSkills || []).join(", "),
    dailyStudyHours: user?.dailyStudyHours || 1,
    targetTimelineMonths: user?.targetTimelineMonths || 3
  });

  useEffect(() => {
    api
      .get("/profile/careers")
      .then(({ data }) => setCareers(data.careers))
      .catch(() => setCareers([]));
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.careerGoal) {
      setError("Please choose a career goal.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        ...form,
        currentSkills: form.currentSkills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),

        dailyStudyHours: Number(form.dailyStudyHours),
        targetTimelineMonths: Number(form.targetTimelineMonths)
      };

      const { data } = await api.put("/profile", payload);

      updateUser(data.user);

      navigate("/assessment");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not save your profile. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const selectedCareer = form.careerGoal;

  return (
    <div className="min-h-[calc(100vh-72px)] bg-gradient-to-br from-slate-50 via-white to-blue-50/40">

      {/* Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-6">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold mb-4">
              <span>✦</span>
              PATHAI PERSONALIZATION
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Build your career profile
            </h1>

            <p className="text-slate-500 mt-2 max-w-2xl leading-relaxed">
              Tell PATHAI where you are today and where you want to go.
              We'll use this information to personalize your assessment,
              roadmap and recommendations.
            </p>
          </div>

          {/* Progress */}
          <div className="bg-white border border-slate-200 rounded-2xl px-5 py-4 shadow-sm min-w-[210px]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500">
                PROFILE SETUP
              </span>
              <span className="text-sm font-bold text-blue-600">
                80%
              </span>
            </div>

            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full w-[80%] bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full" />
            </div>

            <p className="text-[11px] text-slate-400 mt-2">
              Almost ready for your personalized path
            </p>
          </div>

        </div>
      </div>

      {/* Main */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">

        <div className="grid lg:grid-cols-[1fr_330px] gap-7 items-start">

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-slate-200 rounded-3xl shadow-[0_15px_50px_rgba(15,23,42,0.07)] overflow-hidden"
          >

            {/* Form header */}
            <div className="px-6 sm:px-8 py-6 border-b border-slate-100 bg-gradient-to-r from-white to-blue-50/40">

              <div className="flex items-center gap-4">

                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white text-lg shadow-lg shadow-blue-500/20">
                  👤
                </div>

                <div>
                  <h2 className="font-bold text-slate-900">
                    About you
                  </h2>

                  <p className="text-xs text-slate-500 mt-0.5">
                    This information powers your PATHAI experience.
                  </p>
                </div>

              </div>

            </div>

            <div className="p-6 sm:p-8 space-y-7">

              {/* Error */}
              {error && (
                <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  <span>⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-2">
                  What should we call you?
                </label>

                <input
                  className="input w-full"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />

                <p className="text-xs text-slate-400 mt-2">
                  We'll use this to personalize your dashboard.
                </p>
              </div>

              {/* Career */}
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-2">
                  What's your target career?
                </label>

                <select
                  className="input w-full"
                  name="careerGoal"
                  value={form.careerGoal}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select your target career…
                  </option>

                  {careers.map((career) => (
                    <option key={career} value={career}>
                      {career}
                    </option>
                  ))}
                </select>

                <p className="text-xs text-slate-400 mt-2">
                  PATHAI will build your learning path around this goal.
                </p>
              </div>

              {/* Experience */}
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-3">
                  What's your current experience level?
                </label>

                <div className="grid sm:grid-cols-3 gap-3">

                  {["Beginner", "Intermediate", "Advanced"].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          experienceLevel: level
                        })
                      }
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        form.experienceLevel === level
                          ? "border-blue-500 bg-blue-50 shadow-sm"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center mb-3 ${
                          form.experienceLevel === level
                            ? "bg-blue-600 text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {level === "Beginner"
                          ? "🌱"
                          : level === "Intermediate"
                          ? "⚡"
                          : "🚀"}
                      </div>

                      <p className="text-sm font-semibold text-slate-800">
                        {level}
                      </p>

                      <p className="text-[11px] text-slate-400 mt-1">
                        {level === "Beginner"
                          ? "Starting my journey"
                          : level === "Intermediate"
                          ? "I know the fundamentals"
                          : "I'm highly experienced"}
                      </p>
                    </button>
                  ))}

                </div>
              </div>

              {/* Skills */}
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-2">
                  What skills do you already have?
                </label>

                <input
                  className="input w-full"
                  name="currentSkills"
                  value={form.currentSkills}
                  onChange={handleChange}
                  placeholder="e.g. HTML, CSS, JavaScript, React"
                />

                <p className="text-xs text-slate-400 mt-2">
                  Separate multiple skills with commas. Leave blank if you're
                  starting from scratch.
                </p>

                {/* Skill preview */}
                {form.currentSkills.trim() && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {form.currentSkills
                      .split(",")
                      .map((skill) => skill.trim())
                      .filter(Boolean)
                      .map((skill, index) => (
                        <span
                          key={`${skill}-${index}`}
                          className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                  </div>
                )}
              </div>

              {/* Study + Timeline */}
              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-2">
                    Daily study time
                  </label>

                  <div className="relative">
                    <input
                      className="input w-full pr-16"
                      type="number"
                      min="0.5"
                      max="12"
                      step="0.5"
                      name="dailyStudyHours"
                      value={form.dailyStudyHours}
                      onChange={handleChange}
                    />

                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                      HOURS
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-2">
                    Target timeline
                  </label>

                  <div className="relative">
                    <input
                      className="input w-full pr-16"
                      type="number"
                      min="1"
                      max="24"
                      name="targetTimelineMonths"
                      value={form.targetTimelineMonths}
                      onChange={handleChange}
                    />

                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                      MONTHS
                    </span>
                  </div>
                </div>

              </div>

              {/* Submit */}
              <div className="pt-2">

                <button
                  className="w-full py-3.5 rounded-2xl bg-slate-950 hover:bg-blue-600 text-white font-semibold text-sm transition-all shadow-lg hover:shadow-blue-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Building your profile…
                    </span>
                  ) : (
                    "Continue to skill assessment →"
                  )}
                </button>

              </div>

            </div>
          </form>

          {/* Right panel */}
          <aside className="space-y-5">

            {/* Career preview */}
            <div className="rounded-3xl bg-slate-950 text-white p-6 shadow-xl shadow-slate-900/10 overflow-hidden relative">

              <div className="absolute -right-16 -top-16 w-40 h-40 rounded-full bg-blue-500/20 blur-2xl" />
              <div className="absolute -left-10 -bottom-10 w-32 h-32 rounded-full bg-cyan-400/10 blur-2xl" />

              <div className="relative">

                <div className="text-xs uppercase tracking-[0.18em] text-slate-400 font-semibold mb-5">
                  Your target
                </div>

                <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-2xl mb-4">
                  🎯
                </div>

                <h3 className="text-xl font-bold">
                  {selectedCareer || "Choose a career"}
                </h3>

                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  {selectedCareer
                    ? "PATHAI will personalize your learning journey around this career."
                    : "Select a career goal to see your personalized direction."}
                </p>

              </div>
            </div>

            {/* What happens next */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">

              <h3 className="font-bold text-slate-900 mb-5">
                What happens next?
              </h3>

              <div className="space-y-5">

                <div className="flex gap-3">
                  <div className="w-8 h-8 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-sm font-bold">
                    01
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Skill assessment
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      Identify your strengths and skill gaps.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-8 h-8 shrink-0 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center text-sm font-bold">
                    02
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Personalized roadmap
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      Get a learning path based on your goal.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-8 h-8 shrink-0 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm font-bold">
                    03
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Smart recommendations
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      Discover projects and resources to close your gaps.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Privacy */}
            <div className="px-2 flex gap-2 text-xs text-slate-400 leading-relaxed">
              <span>🔒</span>
              <span>
                Your profile information is used only to personalize your
                PATHAI experience.
              </span>
            </div>

          </aside>

        </div>
      </div>
    </div>
  );
}
