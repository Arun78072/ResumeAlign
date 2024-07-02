import { useRouter } from "next/router";
import { BiDislike, BiLike } from "react-icons/bi";
import { AiOutlineDollarCircle } from "react-icons/ai";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { baseUrl } from "@/utils";
import axios from "axios";
import Loader from "@/components/Loader";

export default function Post() {
  const [postData, setPostData] = useState({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { "post-slug": slug } = router.query;
  const getBlogDetails = async (url) => {
    setLoading(true);
    try {
      const response = await axios.get(`${baseUrl}/api/post?sparkId=${url}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.status == 200) {
        const data = response.data;
        setPostData({ ...data.data.posts, user: data.data.user });
        setLoading(false);
      } else {
        toast.error("Something went wrong");
        setLoading(false);
      }
    } catch (e) {
      console.log("Error fetching posts:", e);
      setLoading(false);
      toast.error("Something went wrong");
      router.push("/my-sparks"); 
    }
  };

  useEffect(() => {
    if (slug) {
      setLoading(true);
      getBlogDetails(slug);
    }
  }, [slug]);
  console.log("postData ==========> ", postData);
  return (
    <main>
      <Loader loading={loading} />
      <section className="w-full mt-32 my-5 max-w-screen-lg mx-auto">
        <div>
          <h1 className="font-medium text-6xl">{postData?.title}</h1>
        </div>

        <div className="flex gap-4 mt-7">
          <div style={{ flex: 2 }}>
            <div className="flex items-center justify-end gap-2 mb-3">
              <img
                src={postData?.user?.image}
                className="rounded-full w-[60px] h-[60px]"
              />
              <h4 className="mr-auto">{postData?.user?.name}</h4>

              <span className="flex items-center gap-2">
                <BiLike />
                {postData?.like}
              </span>
              <span className="flex items-center gap-2">
                {" "}
                <BiDislike /> {postData?.disLike}
              </span>
              <span className="flex items-center gap-2">
                {" "}
                <AiOutlineDollarCircle /> {postData?.tip}
              </span>
            </div>
            <div>{postData?.description}</div>
          </div>
          <div style={{ flex: 1 }}>
            <img
              src={postData?.image}
              // src={"assets/c466ff18e9adf7e9fa4f4dfd062dcb6b.png"}
              className="rounded-lg"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
