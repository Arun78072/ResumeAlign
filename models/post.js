import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    category: String,
    userId: String,
    like: { type: String, default: "0" }, // Set default value for like
    disLike: { type: String, default: "0" }, // Set default value for disLike
    tip: { type: String, default: "0" }, // Set default value for tip
    image: String,
  },
  {
    timestamps: true,
  }
);

const Post = mongoose.models.Post || mongoose.model("Post", postSchema);

export default Post;
