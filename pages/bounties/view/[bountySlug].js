import Router, { useRouter } from "next/router";
import { BiDislike, BiLike, BiSolidEdit } from "react-icons/bi";
import {
  AiFillDislike,
  AiFillLike,
  AiOutlineDislike,
  AiOutlineDollarCircle,
} from "react-icons/ai";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { baseUrl, formateDate, nestReplies } from "@/utils";
import axios from "axios";
import Loader from "@/components/Loader";
import { AiOutlineLike } from "react-icons/ai";
import { FaHeart } from "react-icons/fa";
import { LuSendHorizonal } from "react-icons/lu";
import { useSession } from "next-auth/react";
import CommentBox from "@/components/CommentBox";
import { RiDeleteBinFill } from "react-icons/ri";
import ConfirmationBox from "@/components/ConfirmationBox";
import DialogBox from "@/components/DialogBox";
import Link from "next/link";

export default function ViewBounty() {
  const [bountyData, setBountyData] = useState({});
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();
  const [confirmationBox, setConfirmationBox] = useState(false);
  const [submitSparkBox, setSubmitSparkBox] = useState(false);
  const router = useRouter();
  const { bountySlug } = router.query;

  const getBountyDetailsApi = async (url) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${baseUrl}/api/bounty/bounty?bountyId=${url}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status == 200) {
        const data = response.data;
        setBountyData({ ...data.data.bounty, user: data.data.user });
      } else {
        toast.error("Something went wrong");
      }
    } catch (e) {
      if (e?.response?.data?.error == "User not authenticated") {
        toast.error("User not authenticated");
      } else {
        toast.error("Something went wrong");
      }
      //   router.push("/");
    } finally {
      setLoading(false);
    }
  };

  const submitSpark = async (e) => {
    e.preventDefault();
    const sparkId = e.target.elements.sparkId.value;
    setLoading(true);
    try {
      const response = await axios.post(
        `${baseUrl}/api/bounty/submit_spark`,
        { sparkId, bountyId: bountyData._id },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status == 200) {
        setBountyData({
          ...bountyData,
          sparks: [...bountyData.sparks, response.data.data],
        });
        toast.success("Successfully submit spark");
        setSubmitSparkBox(false);
      }
    } catch (e) {
      if (e?.response?.data?.error) {
        toast.error(e?.response?.data?.error);
      } else {
        toast.error("Something went wrong");
      }
      //   router.push("/");
    } finally {
      setLoading(false);
    }
  };

  const acceptSpark = async (sparkId) => {
    setLoading(true);
    try {
      const response = await axios.post(
        `${baseUrl}/api/bounty/accept_spark`,
        { sparkId, bountyId: bountyData._id },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status == 200) {
        // setBountyData({
        //   ...bountyData,
        //   sparks: [...bountyData.sparks, response.data.data],
        // });
        toast.success("Successfully submit spark");
        setSubmitSparkBox(false);
      }
    } catch (e) {
      if (e?.response?.data?.error) {
        toast.error(e?.response?.data?.error);
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle Delete Spark
  const handleDelete = async () => {
    try {
      const response = await axios.post(
        `${baseUrl}/api/bounty/delete_bounty`,
        {
          bounty_id: bountyData._id,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response?.data?.bountyDelete) {
        toast.success("Successfully Delete Bounty");
        router.push("/bounties");
      } else {
        toast.error("Something went wrong");
      }
      setConfirmationBox(false);
    } catch (e) {
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    if (bountySlug) {
      getBountyDetailsApi(bountySlug);
    }
  }, [bountySlug]);
  // console.log("bountyData ========> ", bountyData);
  return (
    <main>
      {/* Loader === */}
      <Loader loading={loading} />
      {/* Confirmation box for delete spark */}
      <ConfirmationBox
        open={confirmationBox}
        title={"Are you sure to delete this Bounty"}
        handleClick={() => {
          handleDelete();
        }}
        handleClose={() => setConfirmationBox(false)}
      />

      {/* DialogBox for show box for submit spark */}
      <DialogBox open={submitSparkBox}>
        <form onSubmit={submitSpark}>
          <h3>Spark ID</h3>
          <input
            type="text"
            name="sparkId"
            className="w-full p-2 rounded-lg block my-2 border border-solid border-black"
            placeholder="enter spark id to submit for this bounty"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setSubmitSparkBox(false);
              }}
              className="mt-auto py-2 w-full px-4 font-medium text-sm border rounded-[8px] text-black bg-gray-100 hover:bg-gray-200 lg:text-medium "
            >
              Cancle
            </button>
            <button
              type="submit"
              className="mt-auto  w-full py-2 px-4 font-medium text-sm border rounded-[8px] text-white bg-black hover:bg-gray-800 lg:text-medium"
            >
              Submit
            </button>
          </div>
        </form>
      </DialogBox>

      <section className="w-full mt-32 my-5 max-w-screen-lg mx-auto p-4">
        <span className="block text-[20px] bg-gray-400 w-fit ml-auto rounded-md px-2.5 py-1.5 text-black">
          Status : {bountyData.status == "ACTIVE" ? "Open" : "Close"}
        </span>
        <h1 className="font-medium lg:text-6xl text-4xl">
          {bountyData?.title}
        </h1>
        <div>
          <div className="flex items-center justify-end gap-2 mb-3">
            {bountyData?.user?.image ? (
              <img
                src={bountyData?.user?.image}
                className="rounded-full w-[60px] h-[60px]"
              />
            ) : (
              <span className="rounded-full w-[60px] h-[60px] flex items-center justify-center bg-gray-200">
                {bountyData?.user?.name.charAt(0)}
              </span>
            )}

            <h4 className="mr-auto">{bountyData?.user?.name}</h4>
            {session?.user?.id === bountyData?.user?._id && (
              <>
                <button
                  onClick={() => {
                    router.push(`/bounties/edit/${bountyData._id}`);
                  }}
                  className="text-xl"
                >
                  <BiSolidEdit />
                </button>

                <button
                  className="text-red-500 text-xl"
                  onClick={() => {
                    setConfirmationBox(true);
                  }}
                >
                  <RiDeleteBinFill />
                </button>
              </>
            )}

            <span className="flex items-center gap-2">
              <AiOutlineDollarCircle /> {bountyData?.amount}
            </span>
          </div>
          <div className="removed_default_css"> {bountyData?.description}</div>
        </div>

        <section className="w-full my-5">
          <div className="max-w-screen-lg mx-auto min-h-[60vh]">
            <div className="flex gap-3 items-center mt-5 justify-between">
              <h3 className="ml-6 text-xl font-medium">
                Sparks Submitted for this Bounty
              </h3>
              <button
                onClick={() => {
                  setSubmitSparkBox(true);
                }}
                className="mt-auto w-fit py-2 px-4 font-medium text-sm border rounded-[8px] text-white bg-black hover:bg-gray-800 lg:text-medium"
              >
                Submit Spark
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white mt-5">
                <thead>
                  <tr className="">
                    <th className="text-left py-2 px-4">Title</th>
                    <th className="text-left py-2 px-4">Votes</th>
                    <th className="text-left py-2 px-4">Comment</th>
                    <th className="text-left py-2 px-4">Date Added</th>
                    {session?.user?.id === bountyData?.user?._id && (
                      <th className="text-left py-2 px-4">Action</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {bountyData.sparks?.map((row, ix) => (
                    <tr key={ix} className="border-b">
                      <td className="text-left py-2 px-4">
                        <Link href={`/posts/view/${row.spark._id}`}>
                          {row?.spark.title}
                        </Link>
                      </td>
                      <td className="text-left py-2 px-4">
                        {row?.spark.voteCount || 0}{" "}
                      </td>
                      <td className="text-left py-2 px-4">
                        {row?.spark.commentCount || 0}
                      </td>
                      <td className="text-left py-2 px-4">
                        {formateDate(row.dateAdded)}
                      </td>
                      {session?.user?.id === bountyData?.user?._id && (
                        <td className="text-left py-2 px-4">
                          <button
                            className="bg-gray-400 text-black py-2 px-3 rounded-lg text-base font-medium"
                            onClick={() => acceptSpark(row.spark._id)}
                          >
                            Accept
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
              {bountyData.sparks?.length == 0 ? (
                <h1 className="text-center mt-3">No Spark Found</h1>
              ) : (
                ""
              )}
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
