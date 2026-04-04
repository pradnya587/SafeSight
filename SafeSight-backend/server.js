import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import foundRoutes from "./routes/foundRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js"; // ✅ import upload

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:3000" })); // allow frontend
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/found", foundRoutes);
app.use("/api/upload", uploadRoutes); // ✅ mount upload

import missingRoutes from "./routes/missingRoutes.js";
app.use("/api/missing", missingRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("SafeSight Backend Running");
});

// DB connection
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});