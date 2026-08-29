
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Assessment() {
  const [career, setCareer] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState(null);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/assessment/questions")
      .then(({ data }) => {
        setCareer(data.career);
        setQuestions(data.questions);
      })
      .catch((err) => {
        setError(
          err.response?.data?.message ||
            "Could not load assessment."
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const selectAnswer = (optionIndex) => {
    if (!questions[current]) return;

    const questionIndex = questions[current].index;

    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionIndex
    }));
  };

  const goNext = () => {
    if (current < questions.length - 1) {
      setCurrent((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goPrevious = () => {
    if (current > 0) {
      setCurrent((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError("");

    try {
      const payload = {
        answers: Object.entries(answers).map(
          ([index, selected]) => ({
            index: Number(index),
            selected
          })
        )
      };

      const { data } = await api.post(
        "/assessment/submit",
        payload
      );

      setResult(data);

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not submit assessment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-72px)] bg-slate-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-blue-50 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-blue-600/30 border-t-blue-600 rounded-full animate-spin" />
          </div>

          <p className="font-semibold text-slate-800">
            Preparing your assessment
          </p>

          <p className="text-sm text-slate-400 mt-1">
            We're personalizing the questions for you…
          </p>
        </div>
      </div>
    );
  }

  if (error && !questions.length) {
    return (
      <div className="min-h-[calc(100vh-72px)] bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-sm">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-red-50 flex items-center justify-center text-2xl">
            ⚠️
          </div>

          <h2 className="text-xl font-bold text-slate-900">
            Assessment unavailable
          </h2>

          <p className="text-sm text-slate-500 mt-2">
            {error}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-5 py-2.5 rounded-xl bg-slate-950 text-white text-sm font-semibold hover:bg-blue-600 transition"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (result) {
    const score = Number(result.score) || 0;

    let performance = "Keep building";
    let performanceText =
      "You have a clear starting point. Use your roadmap to strengthen the skills that matter most.";

    if (score >= 80) {
      performance = "Excellent foundation";
      performanceText =
        "You already have a strong foundation. PATHAI can help you focus on advanced skills and real-world projects.";
    } else if (score >= 60) {
      performance = "Good foundation";
      performanceText =
        "You're on the right track. A few focused improvements can move you significantly closer to your goal.";
    } else if (score >= 40) {
      performance = "Growing foundation";
      performanceText =
        "You have some useful knowledge. Your personalized roadmap will help you strengthen the important gaps.";
    }

    return (
      <div className="min-h-[calc(100vh-72px)] bg-gradient-to-br from-slate-50 via-white to-blue-50/50 px-4 py-12">

        <div className="max-w-3xl mx-auto">

          {/* Success badge */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold">
              <span>✓</span>
              ASSESSMENT COMPLETED
            </div>
          </div>

          {/* Result card */}
          <div className="bg-white border border-slate-200 rounded-[32px] shadow-[0_20px_70px_rgba(15,23,42,0.08)] overflow-hidden">

            <div className="bg-slate-950 px-6 sm:px-10 py-10 text-center text-white relative overflow-hidden">

              <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-blue-500/20 blur-3xl" />
              <div className="absolute -bottom-24 -left-20 w-56 h-56 rounded-full bg-cyan-400/10 blur-3xl" />

              <div className="relative">
                <div className="text-5xl mb-4">
                  {score >= 80
                    ? "🏆"
                    : score >= 60
                    ? "🎯"
                    : "🚀"}
                </div>

                <p className="text-sm text-slate-400">
                  Your PATHAI score
                </p>

                <div className="text-6xl sm:text-7xl font-black tracking-tight mt-2">
                  {score}%
                </div>

                <h1 className="text-xl font-bold mt-3">
                  {performance}
                </h1>

                <p className="text-sm text-slate-400 max-w-lg mx-auto mt-2">
                  {performanceText}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-10">

              <div className="grid sm:grid-cols-3 gap-4 mb-8">

                <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
                  <p className="text-xs text-slate-400 font-medium">
                    SCORE
                  </p>

                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {result.score}%
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
                  <p className="text-xs text-slate-400 font-medium">
                    CORRECT
                  </p>

                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {result.correctCount}
                    <span className="text-sm text-slate-400 font-medium">
                      {" "}
                      / {result.total}
                    </span>
                  </p>
                </div>

                <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4">
                  <p className="text-xs text-blue-500 font-medium">
                    PRIORITY SKILL
                  </p>

                  <p className="text-sm font-bold text-blue-900 mt-2">
                    {result.prioritySkill}
                  </p>
                </div>

              </div>

              {/* Career */}
              <div className="rounded-2xl border border-slate-200 p-5 mb-6">

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                    🎯
                  </div>

                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">
                      Target career
                    </p>

                    <p className="font-bold text-slate-900">
                      {career}
                    </p>
                  </div>
                </div>

              </div>

              {/* Next action */}
              <div className="rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 p-5 mb-8">

                <p className="text-xs text-blue-600 font-bold uppercase tracking-wide">
                  Recommended next step
                </p>

                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  Explore your personalized dashboard
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  See your skill gaps, roadmap progress and
                  personalized recommendations.
                </p>

              </div>

              <button
                className="w-full py-3.5 rounded-2xl bg-slate-950 hover:bg-blue-600 text-white font-semibold text-sm transition-all shadow-lg hover:shadow-blue-500/20"
                onClick={() => navigate("/dashboard")}
              >
                View my personalized dashboard →
              </button>

            </div>
          </div>

        </div>
      </div>
    );
  }

  if (!questions.length) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-slate-500">
        No assessment questions available.
      </div>
    );
  }

  const question = questions[current];
  const selectedAnswer = answers[question.index];

  const answeredCount = Object.keys(answers).length;
  const progress = Math.round(
    ((current + 1) / questions.length) * 100
  );

  const allAnswered =
    questions.every(
      (q) => answers[q.index] !== undefined
    );

  const isLastQuestion =
    current === questions.length - 1;

  return (
    <div className="min-h-[calc(100vh-72px)] bg-gradient-to-br from-slate-50 via-white to-blue-50/40">

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">

        {/* Top section */}
        <div className="mb-8">

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold mb-4">
                <span>✦</span>
                SKILL ASSESSMENT
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
                Discover your skill level
              </h1>

              <p className="text-slate-500 mt-2">
                Personalized for your goal of{" "}
                <span className="font-semibold text-slate-800">
                  {career}
                </span>
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Progress
              </p>

              <p className="text-lg font-bold text-slate-900">
                {current + 1}
                <span className="text-sm text-slate-400">
                  {" "}
                  / {questions.length}
                </span>
              </p>
            </div>

          </div>

          {/* Progress */}
          <div className="mt-6">

            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500">
                Question {current + 1} of {questions.length}
              </span>

              <span className="text-xs font-bold text-blue-600">
                {progress}%
              </span>
            </div>

            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

          </div>
        </div>

        {/* Question card */}
        <div className="bg-white border border-slate-200 rounded-[28px] shadow-[0_15px_50px_rgba(15,23,42,0.06)] overflow-hidden">

          {/* Question header */}
          <div className="px-6 sm:px-8 py-6 border-b border-slate-100">

            <div className="flex items-start gap-4">

              <div className="w-11 h-11 shrink-0 rounded-2xl bg-slate-950 text-white flex items-center justify-center font-bold">
                {String(current + 1).padStart(2, "0")}
              </div>

              <div>
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">
                  Question {current + 1}
                </p>

                <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
                  {question.question}
                </h2>
              </div>

            </div>

          </div>

          {/* Options */}
          <div className="p-6 sm:p-8">

            <div className="space-y-3">

              {question.options.map((option, index) => {
                const selected = selectedAnswer === index;

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => selectAnswer(index)}
                    className={`w-full flex items-center gap-4 p-4 sm:p-5 rounded-2xl border text-left transition-all duration-200 ${
                      selected
                        ? "border-blue-500 bg-blue-50 shadow-sm"
                        : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"
                    }`}
                  >

                    <div
                      className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-sm font-bold transition ${
                        selected
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </div>

                    <span
                      className={`flex-1 text-sm sm:text-base font-medium ${
                        selected
                          ? "text-blue-900"
                          : "text-slate-700"
                      }`}
                    >
                      {option}
                    </span>

                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        selected
                          ? "border-blue-600"
                          : "border-slate-300"
                      }`}
                    >
                      {selected && (
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                      )}
                    </div>

                  </button>
                );
              })}

            </div>

            {/* Answer status */}
            <div className="flex items-center gap-2 mt-5 text-xs text-slate-400">
              <span>
                {selectedAnswer !== undefined
                  ? "✓ Answer selected"
                  : "Select an answer to continue"}
              </span>
            </div>

          </div>

          {/* Navigation */}
          <div className="px-6 sm:px-8 py-5 border-t border-slate-100 bg-slate-50/70">

            <div className="flex items-center justify-between gap-3">

              <button
                type="button"
                onClick={goPrevious}
                disabled={current === 0}
                className="px-4 sm:px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 hover:bg-slate-100 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                ← Previous
              </button>

              <span className="hidden sm:block text-xs text-slate-400">
                {answeredCount} of {questions.length} answered
              </span>

              {!isLastQuestion ? (
                <button
                  type="button"
                  onClick={goNext}
                  disabled={selectedAnswer === undefined}
                  className="px-5 sm:px-6 py-2.5 rounded-xl bg-slate-950 text-white text-sm font-semibold hover:bg-blue-600 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!allAnswered || submitting}
                  className="px-5 sm:px-6 py-2.5 rounded-xl bg-slate-950 text-white text-sm font-semibold hover:bg-blue-600 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {submitting
                    ? "Analyzing…"
                    : "Finish assessment ✓"}
                </button>
              )}

            </div>

            {error && (
              <div className="mt-4 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

          </div>

        </div>

        {/* Question navigation */}
        <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-4">

          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
              Questions
            </p>

            <p className="text-xs text-slate-400">
              {answeredCount}/{questions.length} completed
            </p>
          </div>

          <div className="flex flex-wrap gap-2">

            {questions.map((q, index) => {
              const answered =
                answers[q.index] !== undefined;

              const active = current === index;

              return (
                <button
                  key={q.index}
                  type="button"
                  onClick={() => setCurrent(index)}
                  className={`w-9 h-9 rounded-xl text-xs font-bold transition ${
                    active
                      ? "bg-slate-950 text-white"
                      : answered
                      ? "bg-blue-50 text-blue-600 border border-blue-100"
                      : "bg-slate-50 text-slate-400 border border-slate-100 hover:bg-slate-100"
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}

          </div>

        </div>

      </div>
    </div>
  );
}
