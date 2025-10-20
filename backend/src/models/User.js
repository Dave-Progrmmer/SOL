import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { 
    type: String, 
    required: true,
    unique: true, 
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  name: { 
    type: String, 
    required: true 
  },
  role: { 
    type: String, 
    enum: ["member", "admin"], 
    default: "member" 
  },
  profileImage: String,
  phoneNumber: String,
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster queries
userSchema.index({ email: 1 });

export default mongoose.model("User", userSchema);