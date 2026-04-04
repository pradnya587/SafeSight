import express from "express";
import MissingPerson from "../models/MissingPerson.js";

const router = express.Router();

// Register missing person
router.post("/", async (req, res) => {
  try {
    const missingPerson = await MissingPerson.create(req.body);
    res.status(201).json(missingPerson);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

export default router;