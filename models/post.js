


import mongoose, { Schema } from "mongoose";

const postSchema = new Schema(
  {
    title: String,
    description: String,
    category: String,
    userId: String,
  },
  {
    timestamps: true,
  }
);

const Post = mongoose.models.Post ||  mongoose.model("Post", postSchema);

export default Post;
