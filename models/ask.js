import mongoose from "mongoose";
import Bounty from "./bounty";
import User from "./user";

const replySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
});

const askSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    bounty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Bounty",
    },
    isDelete: { type: Boolean, default: false },
    reply: [replySchema],
    status: {
      type: String,
      enum: ["ACTIVE", "ONHOLD", "INACTIVE"],
      default: "ACTIVE",
    },
  },
  {
    timestamps: true,
  }
);

const Ask = mongoose.models.Ask || mongoose.model("Ask", askSchema);

export default Ask;
