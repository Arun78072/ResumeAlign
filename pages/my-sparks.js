import { CiFilter } from "react-icons/ci";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { baseUrl } from "@/utils";
import axios from "axios";
import { toast } from "react-toastify";
import Link from "next/link";
import Router from "next/router";
import { IoClose } from "react-icons/io5";
import { BiSolidEdit } from "react-icons/bi";
import { RiDeleteBinFill } from "react-icons/ri";
import { useSession, getSession } from "next-auth/react";
import ConfirmationBox from "@/components/ConfirmationBox";
import Loader from "@/components/Loader";
export default function MySparks() {
  const { data: session, status } = useSession();
  const [searchQuery, setSearchQuery] = useState(undefined);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    image: "",
  });
  const [error, setError] = useState({
    title: "",
    category: "",
    description: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);

  const [posts, setPosts] = useState([]);
  const [activeScreen, setActiveScreen] = useState("my_spark");
  const [editFormId, setEditFormId] = useState("");
  const [confirmationBox, setConfirmationBox] = useState(false);
  const [deleteSparkId, setDeleteSparkId] = useState("");

  // Tags
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [tagList, setTagList] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [searchTag, setSearchTag] = useState("");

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

  const searchTags = async (value) => {
    try {
      const response = await axios.post(
        `${baseUrl}/api/post/search_tags`,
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
        setTagList(data.data);
      } else {
        toast.error("Something went wrong");
      }
    } catch (e) {
      toast.error("Something went wrong");
    }
  };

  const SubmitBlog = async () => {
    let hasError = false;

    if (formData.title.length < 2) {
      setError((prevError) => ({
        ...prevError,
        title: "Spark Title is required",
      }));
      hasError = true;
    }

    if (formData.image.length < 2) {
      setError((prevError) => ({
        ...prevError,
        image: "Image Url is required",
      }));
      hasError = true;
    }

    if (formData.description.length < 2) {
      setError((prevError) => ({
        ...prevError,
        description: "Body is required",
      }));
      hasError = true;
    }

    if (hasError) {
      return;
    }
    try {
      setLoading(true)
      const data = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        image: formData.image,
        tags: selectedTags,
      };
      if (activeScreen === "edit_spark") {
        data.id = editFormId;
      }
      const response = await axios.post(
        `${baseUrl}/api/post/${
          activeScreen === "add_spark" ? "post_spark" : "edit_spark"
        }`,
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 201) {
        if (activeScreen === "add_spark") {
          toast.success("Successfully create New Spark");
          setPosts([...posts, response.data.topic]);
        } else {
          toast.success("Successfully Update Spark");
          setPosts(
            posts.map((i) =>
              i._id === editFormId ? { ...response.data.topic } : i
            )
          );
          setEditFormId("");
        }
        setFormData({
          title: "",
          category: "",
          description: "",
          image: "",
        });
        setSelectedTags([]);
        setActiveScreen("my_spark");
      } else {
        console.error("Failed to create post:", response.statusText);
        toast.error("Something Went Wrong");
      }
      setLoading(false)
    } catch (e) {
      setLoading(false)
      toast.error('Something Went Wrong')
      console.log("Error Submit blog ", e);
    }
  };

  const editForm = (item) => {
    console.log("item =========>", item);
    setFormData({
      title: item.title,
      category: item.category,
      description: item.description,
      image: item.image,
    });
    setSelectedTags(item.tags);
    setEditFormId(item._id);
    setActiveScreen("edit_spark");
  };

  const addTags = async (name) => {
    try {
      const response = await axios.post(
        `${baseUrl}/api/post/add_tags`,
        { name },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("handleDelete response =====>", response.data.data[0]);

      if (response.status == 200) {
        const data = response.data;
        handleTags(data.data[0]);
      } else {
        toast.error("Something went wrong");
      }
    } catch (e) {
      toast.error("Something went wrong");
    }
  };

  const handleTags = async (i) => {
    if (selectedTags.some((item) => item.code === i.code)) {
      setSelectedTags(selectedTags.filter((item) => item.code !== i.code));
    } else {
      setSelectedTags([...selectedTags, { code: i.code, name: i.name }]);
    }
    setSearchTag("");
  };

  const handleBlur = (e) => {
    setTimeout(() => {
      setIsInputFocused(false);
    }, 100);
  };

  useEffect(() => {
    getPosts();
  }, []);

  // When user search

  useEffect(() => {
    if (typeof searchQuery == "string") {
      const searchVal = setTimeout(() => {
        searchSpark(searchQuery);
      }, 1000);
      return () => clearTimeout(searchVal);
    }
  }, [searchQuery]);

  useEffect(() => {
    if (typeof searchTag == "string") {
      const searchVal = setTimeout(() => {
        searchTags(searchTag);
      }, 500);
      return () => clearTimeout(searchVal);
    }
  }, [searchTag]);

  // If user is not Loged in
  if (status === "unauthenticated") {
    Router.push("/");
  }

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
              <button className="flex items-center border rounded-lg p-2 ">
                <CiFilter /> Filter
              </button>
              <button
                onClick={() => {
                  // Router.push("/add-sparks");
                  setActiveScreen("add_spark");
                }}
                className="mt-auto w-fit py-2 px-4 font-medium text-sm border rounded-[8px] text-white bg-black hover:bg-gray-800 lg:text-medium"
              >
                Create Spark
              </button>
            </div>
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
                        {row?.comments || 0}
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
        <section className="w-full mt-32 my-5">
          <div className="max-w-screen-lg mx-auto">
            <h1
              className="font-semibold ml-6 text-3xl my-4 cursor-pointer"
              onClick={() => {
                setActiveScreen("my_spark");
                setFormData({
                  title: "",
                  category: "",
                  description: "",
                  image: "",
                });
              }}
            >
              My Sparks
            </h1>
            <h1 className="font-semibold ml-6 text-3xl">Create / Edit Spark</h1>
            <div className="flex flex-col md:flex-row gap-6 p-5">
              {/* <div className="relative p-[40px] w-full md:w-[308px] h-[374px] pt-10 pb-10 pl-5 pr-5 rounded-xl border-2 border-dashed border-[#000] bg-[#e5e7eb] overflow-hidden">
              <input
                type="file"
                accept="image/jpeg, image/jpg, image/png"
                onChange={(e) => {
                  setFormData({ ...formData, image: e.target.files[0] });
                }}
                className="absolute inset-0 w-full h-full opacity-0"
              />
              <p className="w-full h-full flex items-center justify-center">
                Upload Your Blog Image
              </p>
              {formData.image && (
                <img
                  src={`${URL.createObjectURL(formData.image)}`}
                  className="absolute h-full w-full left-0 top-0 object-cover"
                />
              )}
            </div> */}

              <div className="flex flex-col" style={{ flex: 1 }}>
                {/* <div>
                  <label className="block">Select Category</label>
                  <select
                    className="w-full p-2 rounded-lg block my-2 border border-solid border-black"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  >
                    <option value="">Select Category</option>
                    <option value="selfImprovement">Self-improvement</option>
                    <option value="productivity">Productivity</option>
                    <option value="workLifeBalance">Work-life balance</option>
                  </select>
                </div> */}

                <div className="relative" onBlur={handleBlur}>
                  <label className="block">Select Tags</label>
                  <div className="flex items-center gap-1 flex-wrap">
                    {selectedTags.map((item, ix) => {
                      return (
                        <button
                          key={ix}
                          className="flex items-center bg-blue-300 hover:bg-red-400 rounded-md p-1"
                          onClick={() => handleTags(item)}
                        >
                          {item.name} <IoClose />
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      value={searchTag}
                      onChange={(e) => setSearchTag(e.target.value)}
                      onFocus={() => setIsInputFocused(true)}
                      className="w-full p-2 rounded-lg block my-2 border border-solid border-black"
                      placeholder="Search Tag"
                    />

                    {isInputFocused && (
                      <div
                        className="w-full overflow-hidden rounded-lg block my-2 border border-solid border-[#00000040] absolute bg-white top-[36px]"
                        onMouseDown={(e) => {
                          e.preventDefault();
                        }}
                      >
                        {tagList.length > 0 ? (
                          tagList?.map((i, ix) => {
                            return (
                              <div
                                className="block hover:bg-blue-900 hover:text-white cursor-pointer  px-2 flex items-center"
                                key={ix}
                              >
                                <input
                                  type="checkbox"
                                  id={i.code}
                                  name={i.code}
                                  value={i.code}
                                  checked={selectedTags.some(
                                    (item) => item.code === i.code
                                  )}
                                  onChange={() => handleTags(i)}
                                />
                                <label
                                  htmlFor={i.code}
                                  className="p-2 w-full block"
                                >
                                  {i.name}
                                </label>
                              </div>
                            );
                          })
                        ) : (
                          <div className="block cursor-pointer  px-2 flex items-center">
                            {searchTag}{" "}
                            <button
                              className="ml-2 hover:bg-blue-900 hover:text-white rounded py-1 px-3"
                              onClick={() => addTags(searchTag)}
                            >
                              Add Tag
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <div>
                  <label>Spark Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    className="w-full p-2 rounded-lg block my-2 border border-solid border-black"
                    placeholder="Give your spark a title"
                  />
                  <p className="text-xs text-red-500">{error.title}</p>
                </div>
                <div>
                  <label>Image Link *</label>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.value })
                    }
                    className="w-full p-2 rounded-lg block my-2 border border-solid border-black"
                    placeholder="Paste a link to your spark featured image"
                  />
                  <p className="text-xs text-red-500">{error.image}</p>
                </div>
                <div>
                  <label>Body *</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="w-full p-2 rounded-lg block my-2 border border-solid border-black"
                    placeholder="Body text for your Spark. You can use mark down"
                    rows="5"
                  />
                  <p className="text-xs text-red-500">{error.description}</p>
                </div>
                <button
                  className="mt-4 w-fit py-2 px-4 font-medium text-sm border rounded-[8px] text-white bg-black hover:bg-gray-800 lg:text-medium"
                  onClick={SubmitBlog}
                >
                  Save changes
                </button>
              </div>
            </div>
          </div>
        </section>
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
