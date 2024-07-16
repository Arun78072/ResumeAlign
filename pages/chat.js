import { BsMic } from "react-icons/bs";
import { RiImageLine } from "react-icons/ri";
import { FiSmile } from "react-icons/fi";
import { LuSendHorizonal } from "react-icons/lu";
import { useState } from "react";
import axios from "axios";
import { baseUrl } from "@/utils";
import { useSession } from "next-auth/react";
import Router from "next/router";
import { TestResponse } from "./TestResp";
import { FaArrowDown } from "react-icons/fa";

export default function Chat() {
  const { data: session, status } = useSession();

  // If user is not Loged in
  if (status === "unauthenticated") {
    Router.push("/");
  }

  const [loader, setLoader] = useState(false);
  const [searchString, setSearchString] = useState("");
  const [messageData, setMessageData] = useState([]);
  const [streamData, setStreamData] = useState([]);

  const searchCode = async (query) => {
    setMessageData([
      ...messageData,
      {
        id: messageData.length + 1,
        message: query,
        isUser: true,
      },
    ]);
    setSearchString("");
    setLoader(true);
    try {
      setLoader(true);

      const response = await axios.post(
        `https://neo.sdnaprod.com/spark-backend/search/semantic_search`,
        {
          query: query,
          user_id: session.user.id,
          access_codes: ["103", "102"],
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("searchCode response =====>", response.data[0]);
      if (
        response?.data[0]?.error &&
        response?.data[0]?.error.includes("404 Client Error")
      ) {
        setMessageData([
          ...messageData,
          {
            id: messageData.length + 1,
            message: query,
            isUser: true,
          },
          {
            id: messageData.length + 2,
            message: "Salad is not running",
            isUser: false,
          },
        ]);
        setLoader(false);
      } else if (response.status == 200) {
      const messageResponse = response.data;

      // const messageResponse = TestResponse;
      console.log("messageResponse ==========> ", messageResponse);

      await Promise.all(
        messageResponse.map(
          (item, index) =>
            new Promise((resolve) => {
              setTimeout(() => {
                // Replace ** with <b> tags and newline characters with <br/>
                const formattedResponse = item.response
                  .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
                  .replace(/\n/g, "<br/>");
      
                setStreamData((prevResponses) => [
                  ...prevResponses,
                  formattedResponse,
                ]);
      
                resolve();
              }, index * 100); // Adjust the timeout as needed
            })
        )
      );
      

      setMessageData([
        ...messageData,
        {
          id: messageData.length + 1,
          message: query,
          isUser: true,
        },
        {
          id: messageData.length + 2,
          message: messageResponse
            .map((item) => {
              let modifiedResponse = item.response.replace(
                /\*\*(.*?)\*\*/g,
                "<b>$1</b>"
              );
              modifiedResponse = modifiedResponse.replace(/\n/g, "<br/>");
              return modifiedResponse;
            })
            .join(""),
          isUser: false,
        },
      ]);

      setLoader(false);
      setStreamData([]);
      }
    } catch (e) {
      console.log("error ====>", e);
    }
  };

  return (
    <main className="relative">
      <section className="w-full mt-32 my-5 px-3">
        <div className="max-w-screen-lg mx-auto min-h-[60vh] flex flex-col">
          <h1 className="font-semibold ml-6 text-3xl">Chat</h1>
          <div className="p-3 flex-1">
            {messageData?.map((i, ix) => {
              return (
                <div
                  key={ix}
                  className={
                    i.isUser
                      ? "bg-black text-white max-w-[400px] w-fit ml-auto my-3 p-3 rounded-custom1"
                      : "bg-[#E0E0E0] text-[#000] max-w-[70%] w-fit my-3 p-3 rounded-custom"
                  }
                >
                  <div dangerouslySetInnerHTML={{ __html: i.message }} />
                </div>
              );
            })}
            {loader && (
              <div
                className={
                  "bg-[#E0E0E0] text-[#000] max-w-[70%] w-fit my-3 p-3 rounded-custom flex items-center flex-wrap"
                }
              >
                <div className="">
                  <div
                    dangerouslySetInnerHTML={{ __html: streamData.join("") }}
                  />
                  <div className="chat_loader ml-2"></div>
                </div>
              </div>
            )}
          </div>
          <div className="border flex items-center gap-2 rounded-lg overflow-hidden pr-2">
            <input
              type="text"
              className="p-2 grow rounded-xl"
              placeholder="Enter your message"
              value={searchString}
              onChange={(e) => setSearchString(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  searchCode(searchString);
                }
              }}
            />

            <button
              className="text-xl text-[#828282]"
              onClick={() => {
                searchCode(searchString);
              }}
            >
              <LuSendHorizonal />
            </button>
            <button className="text-xl text-[#828282]">
              <BsMic />
            </button>
            <button className="text-xl text-[#828282]">
              <FiSmile />
            </button>
            <button className="text-xl text-[#828282]">
              <RiImageLine />
            </button>
          </div>
        </div>
      </section>
      {/* <div className="absolute rounded-full bg-red-400 p-3 right-7 bottom-20"><FaArrowDown /></div> */}
    </main>
  );
}
