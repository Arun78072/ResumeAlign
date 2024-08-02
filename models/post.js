import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    category: String,
    userId: String,
    tags: [{ code: String, name: String }],
    isProcessed: { type: Boolean, default: false },
    likeCount: { type: String, default: "0" },
    isLiked: { type: Boolean, default: false },
    isDisliked: { type: Boolean, default: false },
    disLikeCount: { type: String, default: "0" },
    isVoted: { type: Boolean, default: false },
    voteCount: { type: Number, default: 0 },
    commentCount: { type: Number, default: 0 },
    tip: { type: String, default: "0" },
    deleted: { type: Boolean, default: false },
    image: String,
  },
  {
    timestamps: true,
  }
);

const Post = mongoose.models.Post || mongoose.model("Post", postSchema);

export default Post;
