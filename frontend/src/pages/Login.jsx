import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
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

    if (!form.email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!form.password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.post("/auth/login", {
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });

      const { token, user } = response.data;

      localStorage.setItem("pathai_token", token);

      if (user) {
        localStorage.setItem("pathai_user", JSON.stringify(user));
      }

      navigate("/dashboard");
    } catch (err) {
      console.error("LOGIN ERROR:", err);

      const message =
        err.response?.data?.message ||
        "Unable to sign in. Please check your credentials and try again.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-slate-50 flex items-center justify-center px-5 py-12">

      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">

        {/* ================= LEFT SIDE ================= */}
        <div className="hidden lg:flex relative bg-slate-950 text-white p-12 flex-col justify-between overflow-hidden">

          <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />

          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

          <div className="relative">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 w-fit">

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

            </Link>

            {/* Heading */}
            <div className="mt-24 max-w-md">

              <div className="inline-flex px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold">
                ✦ WELCOME BACK
              </div>

              <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight mt-6">
                Continue building the career you want.
              </h1>

              <p className="text-slate-400 leading-7 mt-6">
                Pick up where you left off. Your personalized roadmap,
                skill insights and AI career assistant are waiting for you.
              </p>

            </div>

            {/* Dashboard preview */}
            <div className="relative mt-10 rounded-2xl border border-white/10 bg-white/5 p-5">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">
                    YOUR PROGRESS
                  </p>

                  <p className="font-semibold mt-1">
                    Career readiness
                  </p>
                </div>

                <span className="text-2xl font-bold text-blue-400">
                  82%
                </span>
              </div>

              <div className="h-2 bg-slate-800 rounded-full mt-5 overflow-hidden">
                <div className="h-full w-[82%] bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
              </div>

              <div className="grid grid-cols-3 gap-3 mt-5">

                <div className="rounded-xl bg-slate-900/70 p-3">
                  <p className="text-lg">🎯</p>
                  <p className="text-xs text-slate-400 mt-2">
                    Skills
                  </p>
                </div>

                <div className="rounded-xl bg-slate-900/70 p-3">
                  <p className="text-lg">🗺️</p>
                  <p className="text-xs text-slate-400 mt-2">
                    Roadmap
                  </p>
                </div>

                <div className="rounded-xl bg-slate-900/70 p-3">
                  <p className="text-lg">🤖</p>
                  <p className="text-xs text-slate-400 mt-2">
                    AI Coach
                  </p>
                </div>

              </div>

            </div>

          </div>

          <div className="relative text-xs text-slate-500">
            © {new Date().getFullYear()} PATHAI · Career intelligence platform
          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="p-7 sm:p-10 lg:p-12 flex items-center">

          <div className="w-full max-w-md mx-auto">

            {/* Mobile Logo */}
            <div className="lg:hidden mb-10">

              <Link to="/" className="flex items-center gap-3 w-fit">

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

              </Link>

            </div>

            {/* Heading */}
            <div className="mb-8">

              <p className="text-sm font-semibold text-blue-600">
                WELCOME BACK
              </p>

              <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
                Sign in to your journey.
              </h2>

              <p className="text-sm text-slate-500 mt-3 leading-6">
                Access your roadmap, assessments, recommendations and
                personalized career insights.
              </p>

            </div>

            {/* Error */}
            {error && (
              <div className="mb-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

                <span>⚠️</span>

                <p>{error}</p>

              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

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

                <div className="flex items-center justify-between mb-2">

                  <label className="block text-sm font-semibold text-slate-700">
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Forgot password?
                  </button>

                </div>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full h-12 px-4 pr-12 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>

                </div>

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

                    Signing in...

                  </span>
                ) : (
                  "Sign in to PATHAI →"
                )}
              </button>

            </form>

            {/* Divider */}
            <div className="relative my-8">

              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>

              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-xs text-slate-400">
                  New to PATHAI?
                </span>
              </div>

            </div>

            {/* Signup */}
            <Link
              to="/signup"
              className="w-full h-12 rounded-xl border border-slate-200 flex items-center justify-center text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition"
            >
              Create a free account
            </Link>

            {/* Bottom text */}
            <p className="text-center text-xs text-slate-400 mt-7 leading-5">
              Your career workspace is waiting.
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}