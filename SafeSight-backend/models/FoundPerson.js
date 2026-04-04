import mongoose from "mongoose";

const foundPersonSchema = new mongoose.Schema({
  image: String,
  description: String,
  location: String,
  date: Date,

  matches: [
    {
      image: String,
      match: Boolean,
      distance: Number,
    },
  ],

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("FoundPerson", foundPersonSchema);