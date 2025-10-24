import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import userRouter from "./routes/userRoutes.js";
import resumeRouter from "./routes/resumeRoutes.js";
import aiRouter from "./routes/aiRoutes.js";

dotenv.config(); // ✅ Load .env variables

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Database connection
await connectDB();

// ✅ Middleware
app.use(express.json());

// ✅ CORS setup (important for frontend <-> backend communication)
app.use(
  cors({
    origin: "http://localhost:5173", // 👈 Your Vite frontend URL
    credentials: true, // 👈 Allows sending Authorization headers & cookies
  })
);

// ✅ Root route (just to confirm the server runs)
app.get("/", (req, res) => {
  res.send("✅ Server is live and running!");
});

// ✅ Test route to check connection from frontend
app.get("/api/test", (req, res) => {
  res.json({ ok: true, message: "Backend connection successful!" });
});

// ✅ API routes
app.use("/api/user", userRouter);
app.use("/api/resumes", resumeRouter);
app.use("/api/ai", aiRouter);

// ✅ Global error handler (optional but useful)
app.use((err, req, res, next) => {
  console.error("❌ SERVER ERROR:", err);
  res.status(err.status || 500).json({ message: err.message || "Server Error" });
});

// ✅ Start the server
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
