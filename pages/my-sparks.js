import { CiFilter } from "react-icons/ci";
import { useEffect, useState } from "react";
import { baseUrl } from "@/utils";
import axios from "axios";
import { toast } from "react-toastify";
import Link from "next/link";
import Router, { useRouter } from "next/router";
import { BiSolidEdit } from "react-icons/bi";
import { RiDeleteBinFill } from "react-icons/ri";
import { useSession, getSession } from "next-auth/react";
import ConfirmationBox from "@/components/ConfirmationBox/";
import Loader from "@/components/Loader";
import CreateEditSpark from "@/components/Form/CreateEditSpark";

export default function MySparks() {
  const { data: session, status } = useSession();
  const [searchQuery, setSearchQuery] = useState(undefined);
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [activeScreen, setActiveScreen] = useState("my_spark");
  const [editFormId, setEditFormId] = useState("");
  const [confirmationBox, setConfirmationBox] = useState(false);
  const [deleteSparkId, setDeleteSparkId] = useState("");
  const [editFormData, setEditFormData] = useState({});
  const [searchError, setSearchError] = useState("");
  const { pathname, query } = useRouter();

  // If user is not Loged in
  if (status === "unauthenticated") {
    Router.push("/");
  }
  useEffect(() => {
    getPosts();
  }, []);

  const getPosts = async () => {
    try {
      const response = await axios.get(`${baseUrl}/api/post/my_sparks`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.status == 200) {
        const data = response.data;
        setPosts(data.data.reverse());
      } else {
        toast.error("Something went wrong");
      }
    } catch (e) {
      if (e?.response?.data?.error == "User not authenticated") {
        Router.push("/");
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await axios.post(
        `${baseUrl}/api/post/delete_spark`,
        {
          spark_id: id,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response?.data?.postDelete) {
        setPosts(posts.filter((item) => item._id != id));
        toast.success("Successfully Delete Spark");
      } else {
        toast.error("Something went wrong");
      }
      setConfirmationBox(false);
    } catch (e) {
      toast.error("Something went wrong");
    }
  };

  const searchSpark = async (value) => {
    console.log("value ====>", value);
    try {
      const response = await axios.post(
        `${baseUrl}/api/post/search_spark`,
        {
          search_query: value,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status == 200) {
        const data = response.data;
        setPosts(data.data);
      } else {
        toast.error("Something went wrong");
      }
    } catch (e) {
      toast.error("Something went wrong");
    }
  };

  const editForm = (item) => {
    setEditFormData({
      formData: {
        title: item.title,
        category: item.category,
        description: item.description,
        image: item.image,
      },
      selectedTags: item.tags,
      formId: item._id,
    });
    setEditFormId(item._id);
    Router.push("/my-sparks?edit-spark");
    setActiveScreen("edit_spark");
  };

  // When user search
  useEffect(() => {
    if (typeof searchQuery === "string") {
      const trimmedQuery = searchQuery.trim();
      if (trimmedQuery.length < 3 && trimmedQuery.length > 0) {
        setSearchError("Min 3 Characters Required");
        return;
      }
      if (trimmedQuery.length >= 3 || trimmedQuery.length === 0) {
        setSearchError("");
        const searchVal = setTimeout(() => {
          searchSpark(trimmedQuery);
        }, 1000);
        return () => clearTimeout(searchVal);
      }
    }
  }, [searchQuery]);

  useEffect(() => {
    if ("create-spark" in query || "edit-spark" in query) {
      setEditFormData({})
    } else {
      setActiveScreen("my_spark");
    }
  }, [query]);

  return (
    <main className="p-3">
      <Loader loading={loading} />

      {activeScreen === "my_spark" ? (
        <section className="w-full mt-32 my-5">
          <div className="max-w-screen-lg mx-auto min-h-[60vh]">
            <h1 className="font-semibold ml-6 text-3xl">My Sparks</h1>
            <div className="flex gap-3 items-center mt-5">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                }}
                className="grow border p-2 rounded-lg"
                placeholder="Search sparks..."
              />
              {/* <button className="flex items-center border rounded-lg p-2 ">
                <CiFilter /> Filter
              </button> */}
              <button
                onClick={() => {
                  Router.push("/my-sparks?create-spark");
                  setActiveScreen("add_spark");
                }}
                className="mt-auto w-fit py-2 px-4 font-medium text-sm border rounded-[8px] text-white bg-black hover:bg-gray-800 lg:text-medium"
              >
                Create Spark
              </button>
            </div>
            <p className="text-red-500 ml-2">{searchError}</p>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white mt-5">
                <thead>
                  <tr className="">
                    <th className="text-left py-2 px-4">Title</th>
                    <th className="text-left py-2 px-4">Votes</th>
                    <th className="text-left py-2 px-4">Comments</th>
                    <th className="text-left py-2 px-4">Views</th>
                    <th className="text-left py-2 px-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {posts?.map((row, ix) => (
                    <tr key={ix} className="border-b">
                      <td className="text-left py-2 px-4">
                        {" "}
                        <Link href={`/${row._id}`}>{row.title}</Link>
                      </td>
                      <td className="text-left py-2 px-4">
                        {row?.voteCount || 0}{" "}
                      </td>
                      <td className="text-left py-2 px-4">
                        {row?.commentCount || 0}
                      </td>
                      <td className="text-left py-2 px-4">{row?.views || 0}</td>
                      <td className="text-left py-2 px-4">
                        <div className="flex gap-2 items-center">
                          <button
                            onClick={() => {
                              editForm(row);
                            }}
                            className="text-xl"
                          >
                            <BiSolidEdit />
                          </button>
                          <button
                            className="text-red-500 text-xl"
                            onClick={() => {
                              setDeleteSparkId(row._id),
                                setConfirmationBox(true);
                            }}
                          >
                            <RiDeleteBinFill />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {posts.length == 0 ? (
                <h1 className="text-center mt-3">No Spark Found</h1>
              ) : (
                ""
              )}
            </div>
          </div>
        </section>
      ) : activeScreen === "add_spark" || activeScreen === "edit_spark" ? (
        <CreateEditSpark
          data={editFormData}
          handleClose={(res) => {
            if (activeScreen === "add_spark") {
              toast.success("Successfully create New Spark");
              setPosts([res, ...posts]);
            } else {
              toast.success("Successfully Update Spark");
              setPosts(
                posts.map((i) => (i._id === editFormId ? { ...res } : i))
              );
              setEditFormId("");
            }
            setEditFormData({});
            setActiveScreen("my_spark");
          }}
          handleBack={(e) => {
            setActiveScreen(e);
            setEditFormData({});
            setEditFormId();
          }}
        />
      ) : (
        ""
      )}

      <ConfirmationBox
        open={confirmationBox}
        title={"Are you sure to delete this Spark"}
        handleClick={() => {
          handleDelete(deleteSparkId);
        }}
        handleClose={() => setConfirmationBox(false)}
      />
    </main>
  );
}
