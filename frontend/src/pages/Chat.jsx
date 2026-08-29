import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { sendChatMessage } from "../api/api";

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm your PATHAI career assistant. 👋\n\nI can help you with your roadmap, skill gaps, projects, DSA, interviews, or what you should learn next.\n\nWhat would you like to work on?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const quickQuestions = [
    "What should I learn next?",
    "How can I improve my DSA?",
    "Suggest a project for my career goal",
    "How should I prepare for interviews?",
  ];

  const handleSend = async (message = input) => {
    const text = message.trim();

    if (!text || loading) return;

    setInput("");

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text,
      },
    ]);

    setLoading(true);

    try {
      const response = await sendChatMessage(text);

      const reply =
        response.data?.reply ||
        "I couldn't generate a response right now. Please try again.";

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: reply,
        },
      ]);
    } catch (error) {
      console.error("CHAT ERROR:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            error.response?.data?.message ||
            "Sorry, I couldn't process your request right now. Please try again.",
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSend();
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-slate-50">

      {/* Header */}
      <div className="border-b border-slate-200 bg-white">

        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-5">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white text-xl shadow-lg shadow-blue-500/20">
                ✦
              </div>

              <div>
                <div className="flex items-center gap-2">

                  <h1 className="text-lg font-bold text-slate-900">
                    PATHAI Career Assistant
                  </h1>

                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold">
                    AI
                  </span>

                </div>

                <p className="text-xs text-slate-500 mt-1">
                  Your personalized career guidance companion
                </p>
              </div>

            </div>

            <Link
              to="/dashboard"
              className="hidden sm:inline-flex px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
            >
              ← Dashboard
            </Link>

          </div>

        </div>

      </div>

      {/* Chat area */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">

        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">

          {/* Messages */}
          <div className="h-[calc(100vh-330px)] min-h-[450px] overflow-y-auto p-5 sm:p-8">

            <div className="max-w-3xl mx-auto space-y-6">

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${
                    message.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >

                  <div
                    className={`flex gap-3 max-w-[85%] ${
                      message.role === "user"
                        ? "flex-row-reverse"
                        : ""
                    }`}
                  >

                    {/* Avatar */}
                    <div
                      className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-sm ${
                        message.role === "user"
                          ? "bg-slate-900 text-white"
                          : "bg-gradient-to-br from-blue-600 to-cyan-400 text-white"
                      }`}
                    >
                      {message.role === "user" ? "U" : "✦"}
                    </div>

                    {/* Bubble */}
                    <div
                      className={`px-4 py-3 rounded-2xl text-sm leading-6 whitespace-pre-line ${
                        message.role === "user"
                          ? "bg-slate-900 text-white rounded-tr-md"
                          : message.error
                          ? "bg-red-50 border border-red-100 text-red-700 rounded-tl-md"
                          : "bg-slate-50 border border-slate-100 text-slate-700 rounded-tl-md"
                      }`}
                    >
                      {message.text}
                    </div>

                  </div>

                </div>
              ))}

              {/* Typing */}
              {loading && (
                <div className="flex justify-start">

                  <div className="flex gap-3">

                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 text-white flex items-center justify-center">
                      ✦
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-md px-5 py-4">

                      <div className="flex gap-1.5">

                        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />

                        <span
                          className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.15s" }}
                        />

                        <span
                          className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.3s" }}
                        />

                      </div>

                    </div>

                  </div>

                </div>
              )}

              <div ref={messagesEndRef} />

            </div>

          </div>

          {/* Quick questions */}
          <div className="px-5 sm:px-8 pb-4">

            <div className="max-w-3xl mx-auto">

              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Try asking
              </p>

              <div className="flex gap-2 overflow-x-auto pb-2">

                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={loading}
                    onClick={() => handleSend(question)}
                    className="flex-shrink-0 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition disabled:opacity-50"
                  >
                    {question}
                  </button>
                ))}

              </div>

            </div>

          </div>

          {/* Input */}
          <div className="border-t border-slate-100 bg-slate-50/70 p-4 sm:p-5">

            <form
              onSubmit={handleSubmit}
              className="max-w-3xl mx-auto"
            >

              <div className="relative flex items-center">

                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask PATHAI anything about your career..."
                  disabled={loading}
                  className="w-full h-14 pl-5 pr-16 rounded-2xl border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition disabled:bg-slate-100"
                />

                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  className="absolute right-2 w-10 h-10 rounded-xl bg-slate-950 text-white flex items-center justify-center hover:bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition"
                >
                  →
                </button>

              </div>

              <p className="text-[10px] text-slate-400 text-center mt-3">
                PATHAI provides career guidance based on your profile and
                learning goals.
              </p>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}