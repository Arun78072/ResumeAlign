import mongoose from "mongoose";

const likeSchema = new mongoose.Schema(
  {
    postId: String,
    userId : String,
  },
  {
    timestamps: true,
  }
);

const Like = mongoose.models.Like || mongoose.model("Like", likeSchema);

export default Like;
