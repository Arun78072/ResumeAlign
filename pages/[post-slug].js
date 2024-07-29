import { useRouter } from "next/router";
import { BiDislike, BiLike } from "react-icons/bi";
import {
  AiFillDislike,
  AiFillLike,
  AiOutlineDislike,
  AiOutlineDollarCircle,
} from "react-icons/ai";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { baseUrl } from "@/utils";
import axios from "axios";
import Loader from "@/components/Loader";
import { AiOutlineLike } from "react-icons/ai";
import { FaHeart } from "react-icons/fa";
import { LuSendHorizonal } from "react-icons/lu";
import { useSession } from "next-auth/react";

export default function Post() {
  const [postData, setPostData] = useState({});
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();
  const [comments, setComments] = useState([
    {
      user: {
        name: "Arun Kumar",
        email: "arun.kumar@sdnatech.com",
        image:
          "https://lh3.googleusercontent.com/a/ACg8ocILw63TV-afH3jGeztGcOmiXZbKW-LxGYnfvQqXdfo1ryKj-g=s96-c",
      },
      message: {
        comment: "Test Message",
        isLiked: false,
        likeCount: 0,
        replies: [
          {
            user: {
              name: "user name",
              email: "arun.kumar@sdnatech.com",
              image:
                "https://lh3.googleusercontent.com/a/ACg8ocILw63TV-afH3jGeztGcOmiXZbKW-LxGYnfvQqXdfo1ryKj-g=s96-c",
            },
            message: {
              comment: "Test Message Reply",
            },
          },
          {
            user: {
              name: "user name",
              email: "arun.kumar@sdnatech.com",
              image:
                "https://lh3.googleusercontent.com/a/ACg8ocILw63TV-afH3jGeztGcOmiXZbKW-LxGYnfvQqXdfo1ryKj-g=s96-c",
            },
            message: {
              comment: "Test Message Reply",
            },
          },
        ],
      },
    },
  ]);
  const [messageString, setMessageString] = useState("");

  const router = useRouter();
  const { "post-slug": slug } = router.query;

  const getSparkDetailsApi = async (url) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${baseUrl}/api/post/spark?sparkId=${url}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status == 200) {
        const data = response.data;

        setPostData({ ...data.data.posts, user: data.data.user });
        setComments(data.data.comment)
        setLoading(false);
      } else {
        toast.error("Something went wrong");
        setLoading(false);
      }
    } catch (e) {
      if (e?.response?.data?.error == "User not authenticated") {
        toast.error("User not authenticated");
      } else {
        setLoading(false);
        toast.error("Something went wrong");
      }
      router.push("/");
    }
  };

  // For Like Dislike All actions
  const handleAction = async (endpoint, type, id) => {
    try {
      const response = await axios.post(
        `${baseUrl}/api/post/like_dislike_action`,
        { endpoint, type, id },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 200) {
        let newPostData = { ...postData };

        switch (endpoint) {
          case "add_actions":
            if (type === "Like") {
              newPostData.isLiked = true;
              newPostData.likeCount = Number(postData.likeCount) + 1;
            } else {
              newPostData.isDisliked = true;
              newPostData.disLikeCount = Number(postData.disLikeCount) + 1;
            }
            break;
          case "update_actions":
            if (type === "Like") {
              newPostData.isLiked = true;
              newPostData.likeCount = Number(postData.likeCount) + 1;
              newPostData.isDisliked = false;
              newPostData.disLikeCount = postData.disLikeCount - 1;
            } else {
              newPostData.isLiked = false;
              newPostData.likeCount = postData.likeCount - 1;
              newPostData.isDisliked = true;
              newPostData.disLikeCount = Number(postData.disLikeCount) + 1;
            }
            break;
          case "delete_actions":
            if (type === "Like") {
              newPostData.isLiked = false;
              newPostData.likeCount = postData.likeCount - 1;
            } else {
              newPostData.isDisliked = false;
              newPostData.disLikeCount = postData.disLikeCount - 1;
            }
            break;
          default:
            break;
        }

        setPostData(newPostData);
        setLoading(false);
      } else {
        toast.error("Something went wrong");
        setLoading(false);
      }
    } catch (e) {
      setLoading(false);
      toast.error("Something went wrong");
    }
  };

  const handleVotes = async (value) => {
    try {
      const response = await axios.post(
        `${baseUrl}/api/post/handle_vote`,
        { postId: postData._id },
        { headers: { "Content-Type": "application/json" } }
      );
      if (response.status == 200) {
        setPostData({
          ...postData,
          isVoted: !value,
          voteCount: value ? postData.voteCount - 1 : postData.voteCount + 1,
        });
        toast.success("Successfully Update votes");
      }
    } catch (e) {
      setLoading(false);
      toast.error("Something went wrong");
    }
  };

  // Comments APIS
  const addCommentApi = async () => {
    console.log("messageString ===>", messageString.length);
    if (messageString.length < 2) {
      toast.warning("Message is too short.");
      return;
    }
    setLoading(true);
    try {
      const data = {
        postId: postData._id,
        comment: messageString,
      };
      const response = await axios.post(
        `${baseUrl}/api/post/add_comment`,
        { ...data },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 200) {
        console.log("response ====> ", response);
        const newMessage = {
          user: session.user,
          message: {
            comment: messageString,
            isLiked: false,
            likeCount: 0,
            replies: [ ],
          },
        };
        setComments((prevComments) => [newMessage ,...prevComments]);
        setMessageString('');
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
    if (slug) {
      getSparkDetailsApi(slug);
    }
  }, [slug]);

  console.log("comments =====>", session);
  return (
    <main>
      <Loader loading={loading} />
      <section className="w-full mt-32 my-5 max-w-screen-lg mx-auto p-4">
        <div>
          <h1 className="font-medium text-6xl">{postData?.title}</h1>
        </div>

        <div className="flex gap-4 mt-7 flex-col-reverse lg:flex-row">
          <div style={{ flex: 2 }}>
            <div className="flex items-center justify-end gap-2 mb-3">
              <img
                src={postData?.user?.image}
                className="rounded-full w-[60px] h-[60px]"
              />
              <h4 className="mr-auto">{postData?.user?.name}</h4>

              <button
                onClick={() => {
                  handleVotes(postData.isVoted);
                }}
                className={`flex items-center gap-2 ${
                  postData.isVoted ? "text-red-500" : "text-[#9f9f9f]"
                }`}
              >
                <FaHeart />{" "}
                <span className="text-black">{postData?.voteCount}</span>
              </button>
              <span className="flex items-center gap-2">
                <button
                  className={
                    postData.isLiked
                      ? "cursor-pointer text-blue-900"
                      : "cursor-pointer"
                  }
                  onClick={() => {
                    postData.isLiked
                      ? handleAction("delete_actions", "Like", postData._id)
                      : postData.isDisliked
                      ? handleAction("update_actions", "Like", postData._id)
                      : handleAction("add_actions", "Like", postData._id);
                  }}
                >
                  {postData.isLiked ? <AiFillLike /> : <AiOutlineLike />}
                </button>
                {postData?.likeCount}
              </span>

              <span className="flex items-center gap-2">
                <button
                  className={
                    postData.isDisliked
                      ? "cursor-pointer text-red-500"
                      : "cursor-pointer"
                  }
                  onClick={() => {
                    postData.isDisliked
                      ? handleAction("delete_actions", "Dislike", postData._id)
                      : postData.isLiked
                      ? handleAction("update_actions", "Dislike", postData._id)
                      : handleAction("add_actions", "Dislike", postData._id);
                  }}
                >
                  {postData.isDisliked ? (
                    <AiFillDislike />
                  ) : (
                    <AiOutlineDislike />
                  )}
                </button>

                {postData?.disLikeCount}
              </span>
              <span className="flex items-center gap-2">
                <AiOutlineDollarCircle /> {postData?.tip}
              </span>
            </div>
            <div className="flex items-center gap-2 my-3">
              Tags :
              {postData?.tags?.map((item, ix) => {
                return (
                  <div className="bg-blue-200 rounded px-3" key={ix}>
                    {item.name}
                  </div>
                );
              })}{" "}
            </div>
            <div
              dangerouslySetInnerHTML={{ __html: postData?.description }}
              className="removed_default_css"
            ></div>

            {/* ==============   Comment Section start  ==================== */}
            <div>
              <div>
                <div>
                  <h1 className="my-4">Add Your Comments ...</h1>
                  <div className="border flex items-center gap-2 rounded-lg pr-2">
                    <input
                      type="text"
                      className="p-2 grow rounded-xl"
                      value={messageString}
                      placeholder="Add Your Comment ... "
                      onChange={(e) => setMessageString(e.target.value)}
                    />

                    <button
                      className="text-xl text-[#828282]"
                      onClick={() => {
                        addCommentApi();
                      }}
                    >
                      <LuSendHorizonal />
                    </button>
                  </div>

                  {comments?.map((item, index) => (
                    <div
                      className="border-b border-dashed border-gray-400 my-4 py-4"
                      key={index}
                    >
                      <div className="flex items-center gap-2 my-3">
                        <img
                          src={
                            "https://lh3.googleusercontent.com/a/ACg8ocILw63TV-afH3jGeztGcOmiXZbKW-LxGYnfvQqXdfo1ryKj-g=s96-c"
                          }
                          className="rounded-full w-[40px] h-[40px]"
                        />
                        <h4 className="mr-auto font-bold">{item?.user?.name}</h4>
                        <span>5 Min ago</span>
                      </div>
                      <div>
                        <p>{item?.comment}</p>
                      </div>
                      <div className="flex items-center gap-2 ">
                        <span className="flex items-center gap-2">
                          <button className={"cursor-pointer text-blue-900"}>
                            <AiFillLike />
                          </button>
                          {item.message?.likeCount}
                        </span>
                        <button className="px-4 py-[2px] rounded-md text-blue-600 font-semibold">
                          Reply
                        </button>
                        <span className="ml-auto text-blue-600 font-semibold">
                          {item.message?.replies.length}
                        </span>
                      </div>

                      {item?.message?.replies.map((reply, ix) => (
                        <div className="ml-6" key={ix}>
                          <div className="mt-4 ">
                            <div className="flex items-center gap-2 my-3">
                              <img
                                src={
                                  "https://lh3.googleusercontent.com/a/ACg8ocILw63TV-afH3jGeztGcOmiXZbKW-LxGYnfvQqXdfo1ryKj-g=s96-c"
                                }
                                className="rounded-full w-[40px] h-[40px]"
                              />
                              <h4 className="mr-auto font-bold">
                                {reply.user.name}
                              </h4>
                              <span>5 Min ago</span>
                            </div>
                            <div>
                              <p>{reply.message.comment}</p>
                            </div>
                            <div className="flex items-center gap-2 ">
                              <span className="flex items-center gap-2">
                                <button
                                  className={"cursor-pointer text-blue-900"}
                                >
                                  <AiFillLike />
                                </button>
                                207
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}

                  <div className="border flex items-center gap-2 rounded-lg pr-2 mt-4">
                    <input
                      type="text"
                      className="p-2 grow rounded-xl"
                      placeholder="Reply To This Comment ... "
                    />

                    <button className="text-xl text-[#828282]">
                      <LuSendHorizonal />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* ==============   Comment Section end  ==================== */}
          </div>
          <div style={{ flex: 1 }}>
            <img
              src={postData?.image}
              // src={"assets/c466ff18e9adf7e9fa4f4dfd062dcb6b.png"}
              className="rounded-lg h-full object-cover max-h-[500px] border"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
