import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    password: String,
    role: {
      type: String,
      enum: ["TEAM_LEAD", "TEAM_MEMBER"],
      default: "TEAM_MEMBER"
    },
    profileImage: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);
export default mongoose.model("User", userSchema);