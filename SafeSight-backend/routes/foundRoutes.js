import express from "express";
import axios from "axios";

const router = express.Router();

// 🔥 FOUND PERSON → MATCH (URL BASED)
router.post("/", async (req, res) => {
  console.log("🔥 /api/found HIT");

  try {
    const { image, location, dateTime, description } = req.body;

    console.log("BODY:", req.body);

    // ❌ Validation
    if (!image) {
      return res.status(400).json({ message: "Image URL required" });
    }

    console.log("➡ Sending request to Python AI...");

    // 🔥 Send data to Python (URL-based)
    const aiRes = await axios.post(
      "http://127.0.0.1:8000/api/found/",
      {
        image,
        location,
        dateTime,
        description,
      }
    );

    console.log("⬅ Response from Python:");
    console.log("FULL RESPONSE:", aiRes.data);
    console.log("Matches:", aiRes.data.matches);

    // ✅ Send back to frontend
    res.json({
      message: "AI match completed",
      image: aiRes.data.image,
      location: aiRes.data.location,
      description: aiRes.data.description,
      matches: aiRes.data.matches || [],
    });

  } catch (err) {
    console.error("❌ FOUND ERROR:", err.message);

    // 🔥 VERY IMPORTANT (debug Python errors)
    if (err.response) {
      console.error("❌ Python Error Response:", err.response.data);
    }

    res.status(500).json({
      message: "Error processing found person",
      error: err.message,
    });
  }
});

export default router;