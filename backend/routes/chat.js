const express = require("express");
const auth = require("../middleware/auth");
const User = require("../models/User");

const {
  careerAssistant
} = require("../utils/careerAssistant");

const router = express.Router();

// In-memory per-user chat history (short rolling window) so the assistant
// keeps light conversational context. Resets on server restart — fine for
// a lightweight assistant; swap for a DB collection for full persistence.
const HISTORY_LIMIT = 12; // combined user + assistant turns
const historyStore = new Map();

function getHistory(userId) {
  return historyStore.get(String(userId)) || [];
}

function pushHistory(userId, role, text) {
  const key = String(userId);
  const existing = historyStore.get(key) || [];
  const updated = [...existing, { role, text }].slice(-HISTORY_LIMIT);
  historyStore.set(key, updated);
}

router.post("/", auth, async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        message: "Message is required."
      });
    }

    const trimmed = message.trim();

    if (trimmed.length > 2000) {
      return res.status(400).json({
        message: "Message is too long. Please keep it under 2000 characters."
      });
    }

    // req.userId is set by the auth middleware (see middleware/auth.js).
    // The previous version read req.user.id here, which auth.js never sets —
    // that mismatch was why the chat assistant always failed with a 404/500.
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found."
      });
    }

    const history = getHistory(user._id);

    const reply = await careerAssistant({
      message: trimmed,
      user,
      history
    });

    pushHistory(user._id, "user", trimmed);
    pushHistory(user._id, "assistant", reply);

    return res.json({
      reply,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error("CHAT ERROR:", error);

    return res.status(500).json({
      message: "Unable to process your message. Please try again in a moment."
    });
  }
});

// Clears the in-memory conversation history for the current user.
router.delete("/", auth, (req, res) => {
  historyStore.delete(String(req.userId));
  res.json({ message: "Conversation cleared." });
});

module.exports = router;
