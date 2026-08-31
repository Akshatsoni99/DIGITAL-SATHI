import mongoose from "mongoose";

export async function connectDatabase() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is missing in backend/.env");
  }

  try {
    await mongoose.connect(mongoUri);

    console.log("------------------------------------------");
    console.log("MongoDB connected successfully");
    console.log(`Database: ${mongoose.connection.name}`);
    console.log("------------------------------------------");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
}
