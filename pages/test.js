import { baseUrl } from "@/utils";
import axios from "axios";
import { AiFillLike } from "react-icons/ai";
import { LuSendHorizonal } from "react-icons/lu";

export default function test() {
  const testFunction = async () => {
    try {
      const response = await axios.post(`${baseUrl}/api/post/test`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Api Response  ==========>", response);
    } catch (e) {
      console.log(e);
    } finally {
    }
  };
  return (
    <div className="m-28">
      Test Page
      <button onClick={() => testFunction()}>Test Function</button>
    </div>
  );
}
