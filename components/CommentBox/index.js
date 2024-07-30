import { baseUrl } from "@/utils";
import axios from "axios";
import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
import { AiFillLike } from "react-icons/ai";
import { LuSendHorizonal } from "react-icons/lu";
import { toast } from "react-toastify";

export default function CommentBox({ commentData }) {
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
          replies: [
            ...messageData.replies,
            { comment: replyString, user: session.user },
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

  useEffect(() => {
    if (commentData) {
      setMessageData(commentData);
    }
  }, [commentData]);

  return (
    <div className="border-b border-dashed border-gray-400 my-4 py-4">
      <div className="flex items-center gap-2 my-3">
        <img
          src={messageData?.user?.image}
          className="rounded-full w-[40px] h-[40px]"
        />
        <h4 className="mr-auto font-bold">{messageData?.user?.name}</h4>
        <span>5 Min ago</span>
      </div>
      <div>
        <p>{messageData?.comment}</p>
      </div>
      <div className="flex items-center gap-2 ">
        <span className="flex items-center gap-2">
          <button className={"cursor-pointer text-blue-900"}>
            <AiFillLike />
          </button>
          {messageData.message?.likeCount || 0}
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
          {messageData?.replies?.length || 0} Response
        </span>
      </div>
      {replyBoxOpen && (
        <div className="ml-6">
          {messageData?.replies?.map((reply, ix) => (
            <div className="mt-4 " key={ix}>
              <div className="flex gap-2 my-3 items-center">
                <img
                  src={
                    "https://lh3.googleusercontent.com/a/ACg8ocILw63TV-afH3jGeztGcOmiXZbKW-LxGYnfvQqXdfo1ryKj-g=s96-c"
                  }
                  className="rounded-full w-[40px] h-[40px]"
                />
                <h4 className="mr-auto font-bold">{reply.user.name}</h4>
                <span>5 Min ago</span>
              </div>
              <div>
                <p>{reply.comment}</p>
              </div>
              <div className="flex items-center gap-2 ">
                <span className="flex items-center gap-2">
                  <button className={"cursor-pointer text-blue-900"}>
                    <AiFillLike />
                  </button>
                  207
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
