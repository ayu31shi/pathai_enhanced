import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!form.email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.post("/auth/signup", {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });

      const { token, user } = response.data;

      localStorage.setItem("pathai_token", token);

      if (user) {
        localStorage.setItem("pathai_user", JSON.stringify(user));
      }

      navigate("/profile");
    } catch (err) {
      console.error("SIGNUP ERROR:", err);

      const message =
        err.response?.data?.message ||
        "Unable to create your account. Please try again.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-slate-50 flex items-center justify-center px-5 py-12">

      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">

        {/* ================= LEFT PANEL ================= */}
        <div className="hidden lg:flex relative bg-slate-950 text-white p-12 flex-col justify-between overflow-hidden">

          <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />

          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

          <div className="relative">

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center font-black text-lg">
                P
              </div>

              <div>
                <p className="text-xl font-extrabold">
                  PATH<span className="text-blue-400">AI</span>
                </p>

                <p className="text-[9px] tracking-[0.2em] text-slate-500 uppercase">
                  Career Intelligence
                </p>
              </div>
            </div>

            <div className="mt-20 max-w-md">

              <div className="inline-flex px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold">
                ✦ START YOUR JOURNEY
              </div>

              <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight mt-6">
                Your next career move starts here.
              </h1>

              <p className="text-slate-400 leading-7 mt-6">
                Create your PATHAI profile and turn your career goal into a
                personalized learning journey.
              </p>

            </div>

            {/* Feature cards */}
            <div className="mt-10 space-y-3">

              <div className="flex items-center gap-4 rounded-2xl bg-white/5 border border-white/10 p-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  🎯
                </div>

                <div>
                  <p className="font-semibold text-sm">
                    Discover your skill gaps
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    Know exactly where to improve.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-white/5 border border-white/10 p-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                  🗺️
                </div>

                <div>
                  <p className="font-semibold text-sm">
                    Get your personal roadmap
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    Learn in the right order.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-white/5 border border-white/10 p-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                  🤖
                </div>

                <div>
                  <p className="font-semibold text-sm">
                    Ask your AI career assistant
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    Get guidance whenever you need it.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="relative text-xs text-slate-500">
            © {new Date().getFullYear()} PATHAI · Career intelligence platform
          </div>
        </div>

        {/* ================= RIGHT FORM ================= */}
        <div className="p-7 sm:p-10 lg:p-12">

          <div className="max-w-md mx-auto">

            {/* Mobile logo */}
            <div className="lg:hidden flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white font-black">
                P
              </div>

              <div>
                <p className="text-xl font-extrabold">
                  PATH<span className="text-blue-600">AI</span>
                </p>

                <p className="text-[9px] tracking-[0.2em] text-slate-400 uppercase">
                  Career Intelligence
                </p>
              </div>
            </div>

            <div className="mb-8">

              <p className="text-sm font-semibold text-blue-600">
                CREATE YOUR ACCOUNT
              </p>

              <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
                Start building your future.
              </h2>

              <p className="text-sm text-slate-500 mt-3 leading-6">
                Create your account to unlock your personalized PATHAI
                experience.
              </p>

            </div>

            {/* Error */}
            {error && (
              <div className="mb-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <span>⚠️</span>

                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email address
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    className="w-full h-12 px-4 pr-12 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>

                </div>

                <p className="text-xs text-slate-400 mt-2">
                  Use at least 6 characters.
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl bg-slate-950 hover:bg-blue-600 disabled:bg-slate-400 text-white font-semibold transition-all shadow-lg shadow-slate-900/10"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating account...
                  </span>
                ) : (
                  "Create my account →"
                )}
              </button>

            </form>

            {/* Login */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>

              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-xs text-slate-400">
                  Already have an account?
                </span>
              </div>
            </div>

            <Link
              to="/login"
              className="w-full h-12 rounded-xl border border-slate-200 flex items-center justify-center text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition"
            >
              Sign in to PATHAI
            </Link>

            <p className="text-center text-xs text-slate-400 mt-7 leading-5">
              By creating an account, you agree to use PATHAI responsibly for
              your career and learning journey.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}