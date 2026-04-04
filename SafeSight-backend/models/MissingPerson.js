import mongoose from "mongoose";

const missingPersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  description: String,
  lastSeenLocation: String,
  lastSeenDate: Date,
  images: [String], // URLs from Cloudinary
}, { timestamps: true });

export default mongoose.model("MissingPerson", missingPersonSchema);