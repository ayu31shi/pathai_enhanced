import { useEffect, useRef, useState } from "react";
import { sendChatMessage, clearChatHistory } from "../api/api";
import "./CareerChat.css";

const WELCOME_MESSAGE = {
  role: "assistant",
  text: "Hi! I'm your PATHAI Career Assistant 🤖. Ask me about your career, skills, roadmap, projects, DSA, or what you should learn next.",
  timestamp: new Date().toISOString()
};

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}

// Lightweight, dependency-free renderer for the small subset of markdown
// the assistant tends to produce: **bold**, bullet lines ("- " / "* "),
// numbered lines ("1. ") and paragraph breaks. Avoids pulling in a full
// markdown library for a chat bubble.
function renderFormattedText(text) {
  const blocks = text.split(/\n{2,}/);

  return blocks.map((block, blockIndex) => {
    const lines = block.split("\n").filter((l) => l.trim() !== "");
    const isBulletBlock = lines.length > 0 && lines.every((l) => /^\s*[-*]\s+/.test(l));
    const isNumberedBlock = lines.length > 0 && lines.every((l) => /^\s*\d+[.)]\s+/.test(l));

    const renderInline = (line, key) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
      return (
        <span key={key}>
          {parts.map((part, i) =>
            part.startsWith("**") && part.endsWith("**") ? (
              <strong key={i}>{part.slice(2, -2)}</strong>
            ) : (
              <span key={i}>{part}</span>
            )
          )}
        </span>
      );
    };

    if (isBulletBlock) {
      return (
        <ul className="chat-bullet-list" key={blockIndex}>
          {lines.map((line, i) => (
            <li key={i}>{renderInline(line.replace(/^\s*[-*]\s+/, ""), i)}</li>
          ))}
        </ul>
      );
    }

    if (isNumberedBlock) {
      return (
        <ol className="chat-bullet-list" key={blockIndex}>
          {lines.map((line, i) => (
            <li key={i}>{renderInline(line.replace(/^\s*\d+[.)]\s+/, ""), i)}</li>
          ))}
        </ol>
      );
    }

    return (
      <p key={blockIndex}>
        {lines.map((line, i) => (
          <span key={i}>
            {renderInline(line, i)}
            {i < lines.length - 1 && <br />}
          </span>
        ))}
      </p>
    );
  });
}

export default function CareerChat() {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const lastFailedMessage = useRef(null);

  const suggestions = [
    "What should I learn next?",
    "What skills am I missing?",
    "Suggest a project for me",
    "How can I prepare for interviews?"
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
  }, [input]);

  const sendMessage = async (text = input) => {
    const message = text.trim();
    if (!message || loading) return;

    setError("");
    setMessages((prev) => [
      ...prev,
      { role: "user", text: message, timestamp: new Date().toISOString() }
    ]);
    setInput("");
    setLoading(true);

    try {
      const { data } = await sendChatMessage(message);
      lastFailedMessage.current = null;
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply,
          timestamp: data.timestamp || new Date().toISOString()
        }
      ]);
    } catch (err) {
      console.error("CHAT ERROR:", err);
      lastFailedMessage.current = message;
      setError(
        err.response?.data?.message ||
          "Sorry, I couldn't process that. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    if (lastFailedMessage.current) {
      sendMessage(lastFailedMessage.current);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleClear = async () => {
    setMessages([WELCOME_MESSAGE]);
    setError("");
    try {
      await clearChatHistory();
    } catch {
      // Non-critical — the local view is already cleared either way.
    }
  };

  const handleCopy = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch {
      // Clipboard API unavailable — silently ignore.
    }
  };

  return (
    <div className="career-chat">
      <div className="career-chat-header">
        <div className="career-chat-header-info">
          <div className="career-chat-avatar">🤖</div>
          <div>
            <h2>PATHAI Career Assistant</h2>
            <p>Your personal AI career guide</p>
          </div>
        </div>

        <div className="career-chat-header-actions">
          <span className="ai-status">
            <span className="ai-status-dot" /> Online
          </span>
          <button
            type="button"
            className="chat-clear-btn"
            onClick={handleClear}
            title="Clear conversation"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="career-chat-messages">
        {messages.map((message, index) => (
          <div key={index} className={`chat-message ${message.role}`}>
            <div className="message-avatar">
              {message.role === "assistant" ? "🤖" : "🧑"}
            </div>

            <div className="message-bubble-wrap">
              <div className="message-content">
                {renderFormattedText(message.text)}
              </div>
              <div className="message-meta">
                <span className="message-time">{formatTime(message.timestamp)}</span>
                {message.role === "assistant" && (
                  <button
                    type="button"
                    className="message-copy-btn"
                    onClick={() => handleCopy(message.text, index)}
                  >
                    {copiedIndex === index ? "Copied ✓" : "Copy"}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="chat-message assistant">
            <div className="message-avatar">🤖</div>
            <div className="message-bubble-wrap">
              <div className="message-content typing">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="chat-error">
            <span>⚠️ {error}</span>
            {lastFailedMessage.current && (
              <button type="button" onClick={handleRetry}>Retry</button>
            )}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 && (
        <div className="chat-suggestions">
          <p>Try asking:</p>
          <div className="suggestion-list">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => sendMessage(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      <form className="career-chat-input" onSubmit={handleSubmit}>
        <textarea
          ref={textareaRef}
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask PATHAI anything about your career... (Enter to send, Shift+Enter for new line)"
          disabled={loading}
          maxLength={2000}
        />

        <button type="submit" disabled={!input.trim() || loading} aria-label="Send message">
          {loading ? (
            <span className="send-spinner" />
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 2 11 13" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M22 2 15 22l-4-9-9-4 20-7Z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </form>
    </div>
  );
}
