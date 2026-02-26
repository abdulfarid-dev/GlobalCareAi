import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  roomId: String,
  sender: {
    type: String,
    enum: ["user", "ai", "human"]
  },
  message: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Message", messageSchema);
