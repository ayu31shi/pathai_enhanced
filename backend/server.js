require("dotenv").config();

const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const authRoutes = require("./routes/auth");
const profileRoutes = require("./routes/profile");
const assessmentRoutes = require("./routes/assessment");
const skillRoutes = require("./routes/skills");
const recommendationRoutes = require("./routes/recommendations");
const roadmapRoutes = require("./routes/roadmap");
const progressRoutes = require("./routes/progress");
const chatRoutes = require("./routes/chat");
const app = express();

app.use(cors());
app.use(express.json());


app.get("/api/health", (req, res) => {
  res.json({ status: "ok", db: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/assessment", assessmentRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/roadmap", roadmapRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/chat", chatRoutes);

// Fallback 404 for unknown API routes
app.use("/api", (req, res) => res.status(404).json({ message: "Not found." }));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/pathai";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`PathAI backend running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    console.error("Make sure MongoDB is running and MONGO_URI in .env is correct.");
    process.exit(1);
  });