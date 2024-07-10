import connectMongoDB from "@/lib/mongodb";
import Post from "@/models/post";
import User from "@/models/user";
import checkAuth from "../middleware/checkAuth";
import LikeDislike from "@/models/likeDislike";
import Tag from "@/models/tag";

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
  } else if (slug[0] === "search_spark") {
    try {
      const { search_query } = req.body;
      const userId = req.user.id;
      let query = {
        userId,
      };

      if (search_query) {
        query = {
          ...query,
          title: { $regex: search_query, $options: "i" },
        };
      }
      const posts = await Post.find(query);
      res.status(200).json({
        status: 200,
        message: "Topics fetched successfully",
        data: posts,
      });
    } catch (error) {
      console.error("Error creating topic:", error);
      res
        .status(500)
        .json({ error: "Something went wrong while creating the topic" });
    }
  } else if (slug[0] === "like_dislike_action") {
    const { id, type, endpoint } = req.body;
    const userId = req.user.id;
    try {
      let responseMessage;

      if (endpoint === "add_actions") {
        const addAction = await LikeDislike.create({
          postId: id,
          userId,
          type,
        });
        if (!addAction) {
          return res.status(404).json({ error: "No Record Found" });
        }
        responseMessage = `Spark ${type} successfully`;
      } else if (endpoint === "update_actions") {
        const updateAction = await LikeDislike.findOneAndUpdate(
          {
            userId,
            postId: id,
          },
          {
            type,
          },
          { new: true }
        );
        if (!updateAction) {
          return res.status(404).json({ error: "No Record Found" });
        }
        responseMessage = "Post Action Updated successfully";
      } else if (endpoint === "delete_actions") {
        const findPost = await LikeDislike.findOneAndDelete({
          postId: id,
          userId,
        });
        if (!findPost) {
          return res.status(404).json({ error: "No Record Found" });
        }
        responseMessage = "Post Action Deleted successfully";
      } else {
        return res.status(400).json({ error: "Invalid action" });
      }

      res.status(200).json({
        message: responseMessage,
      });
    } catch (error) {
      console.error("Error processing action:", error);
      res
        .status(500)
        .json({ error: "Something went wrong while processing the action" });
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
  } else if (slug[0] === "search_tags") {
    try {
      if (!req.user.id) {
        return res.status(401).json({ error: "User not authenticated" });
      }
      const { search_query } = req.body;
      let query = {}; 
      if (search_query) {
        query = {
          name: { $regex: search_query, $options: "i" },
        };
      }
      const tagList = await Tag.find(query);
      console.log('search_query999 ===>',search_query,tagList)
      res.status(200).json({
        status: 200,
        data: tagList,
      });
    } catch (error) {
      console.error("Error updating post:", error);
      res
        .status(500)
        .json({ error: "Something went wrong while updating the post" });
    }
  } else if (slug[0] === "add_tags") {
    try {
      // const userId = req.user.id;

      // const {name} = req.body
      // console.log('name',name)
      const newTags = await Tag.create([
        { name: "Animal", code: 100 },
        { name: "Wildlife", code: 101 },
        { name: "Nature", code: 102 },
      ]);

      console.log("newTags", newTags);

      res.status(200).json({
        status: 200,
        // data: tags,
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
