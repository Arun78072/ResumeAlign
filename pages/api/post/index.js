import connectMongoDB from "@/lib/mongodb";
import Post from "@/models/post";
import { getToken } from "next-auth/jwt";
import checkAuth from '../middleware/checkAuth';


export default async function handler(req, res) {
  await checkAuth(req, res);

  if (req.method === "POST") {
    try {
      await connectMongoDB();
      const { title, description, category } = req.body;
      const userId = req.user.id;
      const newTopic = await Post.create({
        title,
        description,
        category,
        userId,
      });
      console.log("UserID0000 ====>", userId, newTopic);
      res.status(201).json({ message: "Topic Created", topic: newTopic });
    } catch (error) {
      console.error("Error creating topic:", error);
      res
        .status(500)
        .json({ error: "Something went wrong while creating the topic" });
    }
  } else if (req.method === "GET") {
    try {
      await connectMongoDB();
      const posts = await Post.find({
        userId: req.user.id,
      });
      res.status(200).json({
        status: 200,
        message: "Topics fetched successfully",
        data: posts,
      });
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
