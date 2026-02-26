import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    action: {
      type: String,
      required: true,
      trim: true
    },
    file: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "File"
    },
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: true,
      index: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Activity", activitySchema);