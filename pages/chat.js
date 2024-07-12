import { BsMic } from "react-icons/bs";
import { RiImageLine } from "react-icons/ri";
import { FiSmile } from "react-icons/fi";
import { LuSendHorizonal } from "react-icons/lu";
import { useState } from "react";
import axios from "axios";
import { baseUrl } from "@/utils";
export default function Chat() {
  const [searchString, setSearchString] = useState("");
  const [messageData, setMessageData] = useState([
    { id: 1, message: "What is the definition of KYC?", isUser: true },
    { id: 2, message: "KYC Stands for Know Your Customer", isUser: false },
  ]);
  const searchCode = async (query) => {
    console.log("query ========>", query);
    setMessageData([
      ...messageData,
      {
        id: messageData.length + 1,
        message: query,
        isUser: true,
      },
    ]);
    setSearchString("");
    try {
      const response = await axios.post(
        `${baseUrl}/api/post/semantic_search`,
        {
          search_query: query,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("searchCode resp ======>", response);
    } catch (e) {
      console.log("error ====>", e);
    }
  };
  return (
    <main>
      <section className="w-full mt-32 my-5">
        <div className="max-w-screen-lg mx-auto min-h-[60vh] flex flex-col">
          <h1 className="font-semibold ml-6 text-3xl">Chat</h1>
          <div className="p-3 flex-1">
            {/* <span className="text-center text-[#828282] block text-base">
              Nov 30, 2023, 9:41 AM
            </span> */}
            {messageData?.map((i, ix) => {
              return (
                <div
                  key={ix}
                  className={
                    i.isUser
                      ? "bg-black text-white max-w-[400px] w-fit ml-auto my-3 p-3 rounded-custom1"
                      : "bg-[#E0E0E0] text-[#000] max-w-[400px] w-fit my-3 p-3 rounded-custom"
                  }
                >
                  {i.message}
                </div>
              );
            })}
          </div>
          <div className="border flex items-center gap-2 rounded-lg overflow-hidden pr-2">
            <input
              type="text"
              className="p-2 grow"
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
    </main>
  );
}
