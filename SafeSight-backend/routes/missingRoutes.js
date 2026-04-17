import express from "express";
import MissingPerson from "../models/MissingPerson.js";
import axios from "axios";
import FormData from "form-data";

const router = express.Router();

// Register missing person
router.post("/", async (req, res) => {
  try {
    const {
      name,
      age,
      gender,
      description,
      lastSeenLocation,
      lastSeenDate,
      images,
    } = req.body;

    // 🔴 Validation
    if (!name || !images || images.length === 0) {
      return res.status(400).json({ message: "Name and image required" });
    }

    let embedding = [];

    try {
      // 🧠 Split name for AI
      const [first_name, last_name = ""] = name.split(" ");

      // 🔥 Convert Cloudinary URL → FILE stream
      const imageResponse = await axios.get(images[0], {
        responseType: "stream",
      });

      // 🔥 Create FormData (you kept it — good, future use)
      const formData = new FormData();
      formData.append("first_name", first_name);
      formData.append("last_name", last_name);
      formData.append("age", age);
      formData.append("gender", gender);
      formData.append("last_seen", lastSeenLocation);
      formData.append("date_time", lastSeenDate);
      formData.append("description", description || "");
      formData.append("file", imageResponse.data);

      // 🔥 CALL AI SERVICE (IMPORTANT: URL VERSION)
      const aiRes = await axios.post(
        "http://localhost:8000/api/missing/",
        {
          image: images[0], // ✅ correct for your FastAPI route
        }
      );

      // ✅ FIXED LINE (NO const here)
      embedding = aiRes.data.embedding || [];

      console.log("Embedding received:", embedding.length);

    } catch (aiError) {
      console.log("AI service error:", aiError.message);
      // fallback allowed
    }

    // 🔥 Save in MongoDB
    const missingPerson = await MissingPerson.create({
      name,
      age,
      gender,
      description,
      lastSeenLocation,
      lastSeenDate,
      images,
      embedding, // ✅ NOW WILL SAVE CORRECTLY
    });

    res.status(201).json({
      message: "Missing person registered successfully",
      data: missingPerson,
    });

  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ message: err.message });
  }
});

export default router;