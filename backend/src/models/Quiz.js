// models/Quiz.js
import mongoose from "mongoose";
const quizSchema = new mongoose.Schema({
  question: String,
  options: [String],        // e.g. ["A","B","C","D"]
  correctIndex: Number,     // 0-based index for correct option
  explanation: String,
  tags: [String],
});
export default mongoose.model("Quiz", quizSchema);
