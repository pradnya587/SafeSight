import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "safesight", // ✅ FORCE DATABASE
    });

    console.log("MongoDB Connected:", mongoose.connection.name); // 🔥 debug
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

export default connectDB;