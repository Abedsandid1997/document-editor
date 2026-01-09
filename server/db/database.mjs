import mongoose from "mongoose";

export const connectDB = async () => {
  if (process.env.NODE_ENV === "test") {
    console.log("Test mode: skip real MongoDB connection");
    return;
  }
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
};
