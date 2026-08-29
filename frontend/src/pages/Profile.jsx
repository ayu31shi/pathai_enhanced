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
    api.get("/profile/careers").then(({ data }) => setCareers(data.careers));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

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
        currentSkills: form.currentSkills.split(",").map((s) => s.trim()).filter(Boolean),
        dailyStudyHours: Number(form.dailyStudyHours),
        targetTimelineMonths: Number(form.targetTimelineMonths)
      };
      const { data } = await api.put("/profile", payload);
      updateUser(data.user);
      navigate("/assessment");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-bold text-navy-900 mb-1">Your learner profile</h1>
      <p className="text-slate-500 mb-8">This helps PathAI understand where you're starting from and where you want to go.</p>

      <form onSubmit={handleSubmit} className="card space-y-5">
        {error && <div className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">{error}</div>}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
          <input className="input" name="name" value={form.name} onChange={handleChange} required />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Career goal</label>
          <select className="input" name="careerGoal" value={form.careerGoal} onChange={handleChange} required>
            <option value="">Select a career goal…</option>
            {careers.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Experience level</label>
          <select className="input" name="experienceLevel" value={form.experienceLevel} onChange={handleChange}>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Current skills</label>
          <input className="input" name="currentSkills" value={form.currentSkills} onChange={handleChange} placeholder="e.g. HTML/CSS, JavaScript, SQL" />
          <p className="text-xs text-slate-400 mt-1">Comma-separated. Leave blank if you're starting from scratch.</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Daily study hours</label>
            <input className="input" type="number" min="0.5" max="12" step="0.5" name="dailyStudyHours" value={form.dailyStudyHours} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Target timeline (months)</label>
            <input className="input" type="number" min="1" max="24" name="targetTimelineMonths" value={form.targetTimelineMonths} onChange={handleChange} />
          </div>
        </div>

        <button className="btn-primary w-full" type="submit" disabled={loading}>
          {loading ? "Saving…" : "Save & continue to assessment"}
        </button>
      </form>
    </div>
  );
}
