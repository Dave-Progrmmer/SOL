// models/Prayer.js
import mongoose from "mongoose";
const prayerSchema = new mongoose.Schema({
  message: { type: String, required: true },
  fromName: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  answered: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});
export default mongoose.model("Prayer", prayerSchema);
