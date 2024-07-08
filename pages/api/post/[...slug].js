import connectMongoDB from "@/lib/mongodb";
import Post from "@/models/post";
import User from "@/models/user";
import checkAuth from "../middleware/checkAuth";
import LikeDislike from "@/models/likeDislike";

export default async function handler(req, res) {
  await checkAuth(req, res);
  await connectMongoDB();
  const { slug } = req.query;
  if (slug[0] === "my_sparks") {
    try {
      if (!req.user || !req.user.id) {
        return res.status(401).json({ error: "User not authenticated" });
      }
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
  } else if (slug[0] === "spark") {
    try {
      const { sparkId } = req.query;
      const userId = req.user.id;
      const posts = await Post.findOne({
        _id: sparkId,
      });

      if (!posts._id) {
        res.status(404).json({ error: "Invalid Spark Id" });
      }

      const userData = await User.findOne({ id: posts.userId });

      const findLikeCount = await LikeDislike.find({
        postId: sparkId,
      });

      posts.likeCount =
        findLikeCount.filter((item) => item.type === "Like").length || 0;
      posts.disLikeCount =
        findLikeCount.filter((item) => item.type === "Dislike").length || 0;
      posts.isLiked =
        findLikeCount.filter(
          (item) => item.userId === userId && item.type === "Like"
        ).length > 0
          ? true
          : false;
      posts.isDisliked =
        findLikeCount.filter(
          (item) => item.userId === userId && item.type === "Dislike"
        ).length > 0
          ? true
          : false;

      res.status(200).json({
        status: 200,
        message: "Topics fetched successfully",
        data: {
          posts,
          user: userData,
        },
      });
    } catch (error) {
      console.error("Error fetching topics:", error);
      res
        .status(500)
        .json({ error: "Something went wrong while fetching topics" });
    }
  } else if (slug[0] === "all_spark") {
    try {
      const posts = await Post.find({});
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
  } else if (slug[0] === "post_spark") {
    try {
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
  } else if (slug[0] === "edit_spark") {
    try {
      const { title, description, category, image, id } = req.body;
      const userId = req.user.id;
      const newTopic = await Post.findOneAndUpdate(
        { _id: id, userId },
        {
          title,
          description,
          category,
          image,
          userId,
        },
        { new: true }
      );
      res
        .status(201)
        .json({ message: "Topic Created", topic: newTopic, status: 201 });
    } catch (error) {
      console.error("Error creating topic:", error);
      res
        .status(500)
        .json({ error: "Something went wrong while creating the topic" });
    }
  } else if (slug[0] === "like_spark") {
    try {
      const { id } = req.body;
      const userId = req.user.id;
      let findPost = await Post.find({
        _id: id,
      });
      const findLikeCount = await LikeDislike.find({
        postId: id,
        type: "Like",
      });

      const userLikeThis = findLikeCount.filter(
        (item) => item.userId === userId
      );
      if (userLikeThis.length > 0) {
        await LikeDislike.deleteOne({
          _id: userLikeThis[0]._id.toString(),
        });
        findPost[0].isLiked = false;
        findPost[0].likeCount = findLikeCount.length - 1;
      } else {
        await LikeDislike.create({
          postId: id,
          userId,
          type: "Like",
        });
        findPost[0].isLiked = true;
        findPost[0].likeCount = findLikeCount.length + 1;
      }

      if (!findPost) {
        return res.status(404).json({ error: "Post not found" });
      }
      res.status(200).json({
        message: "Post updated successfully",
        post: findPost[0],
      });
    } catch (error) {
      console.error("Error creating topic:", error);
      res
        .status(500)
        .json({ error: "Something went wrong while creating the topic" });
    }
  } else if (slug[0] === "dislike_spark") {
    try {
      const { id } = req.body;
      const userId = req.user.id;
      // Check if the post exists
      const findPost = await Post.findById(id);
      if (!findPost) {
        return res.status(404).json({ error: "Post not found" });
      }
      const findLikeCount = await LikeDislike.find({ postId: id });
      const userDislike = findLikeCount.find(
        (item) => item.userId === userId && item.type === "Dislike"
      );

      if (userDislike) {
        await LikeDislike.findByIdAndDelete(userDislike._id);
        findPost.isDisliked = false;
        findPost.disLikeCount =
          findLikeCount.filter((item) => item.type === "Dislike").length - 1; // Decrease dislike count
      } else {
        await LikeDislike.create({
          postId: id,
          userId,
          type: "Dislike",
        });

        // Update post's dislike status and count
        findPost.isDisliked = true;
        findPost.disLikeCount =
          findLikeCount.filter((item) => item.type === "Dislike").length + 1; // Increase dislike count
      }

      // Save the updated post
      await findPost.save();

      // Respond with success message and updated post data
      res.status(200).json({
        message: "Post updated successfully",
        post: findPost,
      });
    } catch (error) {
      console.error("Error updating post:", error);
      res
        .status(500)
        .json({ error: "Something went wrong while updating the post" });
    }
  } else if (slug[0] === "delete_spark") {
    try {
      const { spark_id } = req.body;
      const userId = req.user.id;
      const findPost = await Post.deleteOne({
        _id: spark_id,
        userId,
      });
      if (!findPost) {
        return res.status(404).json({ error: "Post not found" });
      }
      res.status(200).json({
        message: "Post updated successfully",
        postDelete: true,
      });
    } catch (error) {
      console.error("Error updating post:", error);
      res
        .status(500)
        .json({ error: "Something went wrong while updating the post" });
    }
  } else {
    res.status(405).json({ message: "Method Not Allowed" });
  }
  res.end(`Post: ${slug.join(", ")}`);
}
