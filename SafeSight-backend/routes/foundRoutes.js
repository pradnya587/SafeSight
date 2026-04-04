import express from "express";
import multer from "multer";
import FoundPerson from "../models/FoundPerson.js";
import axios from "axios";

const router = express.Router();

// Use memory storage for image uploads
const upload = multer({ storage: multer.memoryStorage() });

// 📸 Report found person + AI matching
router.post("/", upload.single("image"), async (req, res) => {
  try {
    // 1️⃣ Check if image was uploaded
    if (!req.file) return res.status(400).json({ message: "No image uploaded" });

    // Convert image buffer to base64 for AI service
    const base64Image = req.file.buffer.toString("base64");

    // 2️⃣ Call AI service to get top matches
    let matches = [];
    try {
      const aiRes = await axios.post("http://localhost:8000/match", {
        image: base64Image,
      });

      matches = aiRes.data.matches || []; // Ensure it's an array
    } catch (err) {
      console.error("AI service error:", err.message);
    }

    // 3️⃣ Save found person report along with matches
    const reportData = {
      ...req.body,
      matches,
      image: base64Image, // store image or optionally store URL later
    };

    const report = await FoundPerson.create(reportData);

    res.status(201).json(report);
  } catch (err) {
    console.error("Error reporting found person:", err.message);
    res.status(500).json({ message: err.message });
  }
});

export default router;