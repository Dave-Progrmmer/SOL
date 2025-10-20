// models/Sermon.js
import mongoose from "mongoose";
const sermonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  speaker: String,
  description: String,
  mediaUrl: String,         // S3 or Cloudinary URL
  mediaType: { type: String, enum: ["video","audio"] },
  thumbnailUrl: String,
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  publishedAt: Date,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Sermon", sermonSchema);
