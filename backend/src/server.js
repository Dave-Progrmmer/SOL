import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import morgan from "morgan";

// Import routes
import userRoute from "./routes/userRoute.js";
import announcementsRoute from "./routes/announcementsRoute.js";
import eventRoute from "./routes/eventRoute.js";
import quizRoute from "./routes/quizRoute.js";
import sermonRoute from "./routes/sermonRoute.js";
import prayerRoute from "./routes/prayerRoute.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// Database connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

connectDB();

// Health check route
app.get("/", (req, res) => {
  res.json({ message: "Church App API is running" });
});

// API Routes
app.use("/api/users", userRoute);
app.use("/api/announcements", announcementsRoute);
app.use("/api/events", eventRoute);
app.use("/api/quizzes", quizRoute);
app.use("/api/sermons", sermonRoute);
app.use("/api/prayers", prayerRoute);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    error: process.env.NODE_ENV === "development" ? err : {},
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;