import { baseUrl } from "@/utils";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Loader from "../Loader";
import { toast } from "react-toastify";

export default function MyBounty() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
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
console.log('posts ===> ',posts)
  return (
    <>
      {loading ? (
          <Loader loading={loading} />
      ) : (
        <div>
          <h1>My Bounty File</h1>
          {posts.map((item)=>{
            <div>

                sds
            </div>
          })}
        </div>
      )}
    </>
  );
}
