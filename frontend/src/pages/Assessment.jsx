import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Assessment() {
  const [career, setCareer] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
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
      .catch((err) => setError(err.response?.data?.message || "Could not load assessment."))
      .finally(() => setLoading(false));
  }, []);

  const selectAnswer = (index, optionIndex) => setAnswers({ ...answers, [index]: optionIndex });

  const handleSubmit = async () => {
    setSubmitting(true);
    setError("");
    try {
      const payload = { answers: Object.entries(answers).map(([index, selected]) => ({ index: Number(index), selected })) };
      const { data } = await api.post("/assessment/submit", payload);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit assessment.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="min-h-[70vh] flex items-center justify-center text-slate-500">Loading assessment…</div>;

  if (error && !questions.length) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <p className="text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-4 py-3 inline-block">{error}</p>
      </div>
    );
  }

  if (result) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="card">
          <div className="text-5xl mb-4">🎉</div>
          <h1 className="text-2xl font-bold text-navy-900 mb-2">Assessment complete!</h1>
          <p className="text-slate-600 mb-6">
            You scored <span className="font-bold text-brand-blue">{result.score}%</span> ({result.correctCount}/{result.total} correct) for <span className="font-semibold">{career}</span>.
          </p>
          <p className="text-sm text-slate-500 mb-6">Priority skill to focus on next: <span className="font-semibold text-navy-900">{result.prioritySkill}</span></p>
          <button className="btn-primary w-full" onClick={() => navigate("/dashboard")}>View my dashboard</button>
        </div>
      </div>
    );
  }

  const allAnswered = questions.every((q) => answers[q.index] !== undefined);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-bold text-navy-900 mb-1">Quick skill assessment</h1>
      <p className="text-slate-500 mb-8">5 questions based on your goal: <span className="font-semibold">{career}</span>.</p>

      {error && <div className="mb-4 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">{error}</div>}

      <div className="space-y-5">
        {questions.map((q) => (
          <div key={q.index} className="card">
            <p className="font-medium text-navy-900 mb-4">{q.index + 1}. {q.question}</p>
            <div className="space-y-2">
              {q.options.map((opt, i) => (
                <label
                  key={i}
                  className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 cursor-pointer transition-colors ${
                    answers[q.index] === i ? "border-brand-blue bg-blue-50" : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="radio"
                    name={`q-${q.index}`}
                    checked={answers[q.index] === i}
                    onChange={() => selectAnswer(q.index, i)}
                    className="accent-brand-blue"
                  />
                  <span className="text-sm text-slate-700">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button className="btn-primary w-full mt-6" disabled={!allAnswered || submitting} onClick={handleSubmit}>
        {submitting ? "Submitting…" : "Submit assessment"}
      </button>
    </div>
  );
}
