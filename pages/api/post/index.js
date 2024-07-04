import connectMongoDB from "@/lib/mongodb";
import Post from "@/models/post";
import User from "@/models/user";
import checkAuth from "../middleware/checkAuth";

export default async function handler(req, res) {
  await checkAuth(req, res);

  if (req.method === "POST") {
    console.log("likepost ==========>", req.body.type);
    if (req.body.type === "add_post") {
      try {
        await connectMongoDB();
        const { title, description, category, image } = req.body;
        const userId = req.user.id;
        const newTopic = await Post.create({
          title,
          description,
          category,
          image,
          userId,
        });
        res
          .status(201)
          .json({ message: "Topic Created", topic: newTopic, status: 201 });
      } catch (error) {
        console.error("Error creating topic:", error);
        res
          .status(500)
          .json({ error: "Something went wrong while creating the topic" });
      }
    } else if (req.body.type === "Like") {
      try {
        await connectMongoDB();
        const { id,value } = req.body;
        const updatedPost = await Post.findOneAndUpdate(
          { _id: id },
          { isLiked: value }
        );
        if (!updatedPost) {
          return res.status(404).json({ error: "Post not found" });
        }
        res.status(200).json({
          message: "Post updated successfully",
          post: updatedPost,
        });
      } catch (error) {
        console.error("Error creating topic:", error);
        res
          .status(500)
          .json({ error: "Something went wrong while creating the topic" });
      }
    }
  } else if (req.method === "GET") {
    try {
      await connectMongoDB();
      const { sparkId } = req.query;
      console.log("sparkId ==========>", sparkId);
      if (sparkId) {
        if (sparkId == "All") {
          const posts = await Post.find({});
          res.status(200).json({
            status: 200,
            message: "Topics fetched successfully",
            data: posts,
          });
        } else {
          const posts = await Post.findOne({
            _id: sparkId,
          });

          if (!posts._id) {
            res.status(404).json({ error: "Invalid Spark Id" });
          }
          const userData = await User.findOne({ id: posts.userId });

          res.status(200).json({
            status: 200,
            message: "Topics fetched successfully",
            data: {
              posts,
              user: userData,
            },
          });
        }
      } else {
        const posts = await Post.find({
          userId: req.user.id,
        });
        res.status(200).json({
          status: 200,
          message: "Topics fetched successfully",
          data: posts,
        });
      }
    } catch (error) {
      console.error("Error fetching topics:", error);
      res
        .status(500)
        .json({ error: "Something went wrong while fetching topics" });
    }
  } else {
    res.status(405).json({ message: "Method Not Allowed" });
  }
}
