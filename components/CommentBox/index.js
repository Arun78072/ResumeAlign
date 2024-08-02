import { baseUrl, formatTimeAgo } from "@/utils";
import axios from "axios";
import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
import { AiFillLike, AiOutlineLike } from "react-icons/ai";
import { LuSendHorizonal } from "react-icons/lu";
import { toast } from "react-toastify";
import { MdDelete } from "react-icons/md";

export default function CommentBox({ commentData ,deleteRecord }) {
  const [replyBoxOpen, setReplyBoxOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [replyString, setReplyString] = useState("");
  const [messageData, setMessageData] = useState({});
  const { data: session } = useSession();

  const addReplyApi = async () => {
    if (replyString.length < 2) {
      toast.warning("Reply is too short.");
      return;
    }
    setLoading(true);
    try {
      const data = {
        postId: messageData.postId,
        commentId: messageData._id,
        replyString,
      };
      const response = await axios.post(
        `${baseUrl}/api/post/add_comment_reply`,
        { ...data },
        { headers: { "Content-Type": "application/json" } }
      );
      if (response.status === 200) {
        const newReply = {
          ...messageData,
          reply: [
            ...messageData.reply,
            { ...response.data.data, user: session.user },
          ],
        };
        setMessageData(newReply);
        setReplyString("");
      } else {
        toast.error("Something went wrong");
      }
    } catch (e) {
      console.error("Error adding comment:", e);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  const likeComment = async (id, type) => {
    try {
      const data = {
        commentId: id,
      };
      const response = await axios.post(
        `${baseUrl}/api/post/like_comment`,
        { ...data },
        { headers: { "Content-Type": "application/json" } }
      );
      if (response.status === 200) {
        console.log("response =====>", response);
        if (type == "comment") {
          setMessageData((prev) => ({
            ...prev,
            isLiked: !prev.isLiked,
            likeCount: prev.isLiked ? prev.likeCount - 1 : prev.likeCount + 1,
          }));
        } else {
          setMessageData((prev) => ({
            ...prev,
            reply: prev.reply.map((item) =>
              item._id === id
                ? {
                    ...item,
                    isLiked: !item.isLiked,
                    likeCount: item.isLiked
                      ? item.likeCount - 1
                      : item.likeCount + 1,
                  }
                : item
            ),
          }));
        }
      } else {
        toast.error("Something went wrong");
      }
    } catch (e) {
      console.error("Error adding comment:", e);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  const deleteComment = async (id, type) => {
    try {
      const response = await axios.post(
        `${baseUrl}/api/post/delete_comment?commentId=${id}&type=${type}`,
        { headers: { "Content-Type": "application/json" } }
      );
      if (response.status === 200) {
        console.log("response =====>", response);
        if (type === "reply") {
          setMessageData({
            ...messageData,
            reply: messageData.reply.filter((i) => i._id != id),
          });
        } else {
          deleteRecord(id)
          // setMessageData({});
        }
      } else {
        toast.error("Something went wrong");
      }
    } catch (e) {
      console.error("Error adding comment:", e);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (commentData) {
      setMessageData(commentData);
    }
  }, [commentData]);

  console.log("messageData", messageData);

  return (
    <div className="border-b border-dashed border-gray-400 my-4 py-4">
      <div className="flex items-center gap-2 my-1">
        <img
          src={messageData?.user?.image}
          className="rounded-full w-[40px] h-[40px]"
        />
        <h4 className="mr-auto font-bold">{messageData?.user?.name}</h4>
        <button
          className={"cursor-pointer text-blue-900"}
          onClick={() => likeComment(messageData._id, "comment")}
        >
          {messageData.isLiked == true ? <AiFillLike /> : <AiOutlineLike />}
        </button>
      </div>
      <div className="ml-11 flex items-start justify-between">
        <p>{messageData?.comment}</p>{" "}

        {messageData?.user?._id === session.user.id || messageData?.user?.id === session.user.id ?  <button
          className="text-red-500 text-lg"
          onClick={() => deleteComment(messageData._id, "comment")}
        >
          <MdDelete />
        </button> :''}
       
      </div>
      <div className="flex items-center gap-2 ml-11">
        <span className="text-sm font-semibold">
          {formatTimeAgo(messageData.updatedAt)}
        </span>
        <span className="text-sm font-semibold">
          {messageData?.likeCount || 0} Likes
        </span>
        <button
          className="px-4 py-[2px] rounded-md text-blue-600 font-semibold"
          onClick={() => setReplyBoxOpen(!replyBoxOpen)}
        >
          Reply
        </button>
        <span
          className="ml-auto text-blue-600 font-semibold cursor-pointer"
          onClick={() => setReplyBoxOpen(!replyBoxOpen)}
        >
          {messageData?.reply?.length || 0} Response
        </span>
      </div>
      {replyBoxOpen && (
        <div className="ml-6 mr-6">
          {messageData?.reply?.map((reply, ix) => (
            <div className="mt-4 " key={ix}>
              <div className="flex gap-2 my-1 items-center">
                <img
                  src={
                    "https://lh3.googleusercontent.com/a/ACg8ocILw63TV-afH3jGeztGcOmiXZbKW-LxGYnfvQqXdfo1ryKj-g=s96-c"
                  }
                  className="rounded-full w-[40px] h-[40px]"
                />
                <h4 className="mr-auto font-bold">{reply.user.name}</h4>
                <button
                  onClick={() => likeComment(reply._id, "reply")}
                  className={"cursor-pointer text-blue-900"}
                >
                  {reply.isLiked == true ? <AiFillLike /> : <AiOutlineLike />}
                </button>
              </div>
              <div className="ml-11 flex items-start justify-between">
                <p>{reply?.comment}</p>{" "}

                {reply?.user?._id === session.user.id || reply?.user?.id === session.user.id ?  
                <button
                  className="text-red-500 text-lg"
                  onClick={() => deleteComment(reply._id, "reply")}
                >
                  <MdDelete />
                </button> :""}
              </div>
              <div className="flex items-center gap-2 ml-11">
                <span className="text-sm font-semibold">
                  {formatTimeAgo(reply.updatedAt)}
                </span>
                <span className="text-sm font-semibold">
                  {reply?.likeCount || 0} Likes
                </span>
              </div>
            </div>
          ))}

          <div className="border flex items-center gap-2 rounded-lg pr-2 mt-4">
            <input
              type="text"
              className="p-2 grow rounded-xl"
              value={replyString}
              placeholder="Reply To This Comment ... "
              onChange={(e) => setReplyString(e.target.value)}
              onKeyDown={(e) => e.key == "Enter" && addReplyApi()}
            />

            <button
              className="text-xl text-[#828282]"
              onClick={() => addReplyApi()}
            >
              <LuSendHorizonal />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
