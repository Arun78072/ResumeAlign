import { AiFillLike } from "react-icons/ai";
import { LuSendHorizonal } from "react-icons/lu";

export default function test() {
  return (
    <div className="m-28">
      <div>
        <h1 className="my-4">Add Your Comments ...</h1>
        <div className="border flex items-center gap-2 rounded-lg pr-2">
          <input
            type="text"
            className="p-2 grow rounded-xl"
            placeholder="Add Your Comment ... "
          />

          <button className="text-xl text-[#828282]">
            <LuSendHorizonal />
          </button>
        </div>

        <div className="border-b border-dashed border-gray-400 my-4 py-4">
          <div className="flex items-center gap-2 my-3">
            <img
              src={
                "https://lh3.googleusercontent.com/a/ACg8ocILw63TV-afH3jGeztGcOmiXZbKW-LxGYnfvQqXdfo1ryKj-g=s96-c"
              }
              className="rounded-full w-[40px] h-[40px]"
            />
            <h4 className="mr-auto font-bold">User Name</h4>
            <span>5 Min ago</span>
          </div>
          <div>
            <p>This is the body of comment </p>
          </div>
          <div className="flex items-center gap-2 ">
            <span className="flex items-center gap-2">
              <button className={"cursor-pointer text-blue-900"}>
                <AiFillLike />
              </button>
              207
            </span>
            <button className="px-4 py-[2px] rounded-md text-blue-600 font-semibold">
              Reply
            </button>
            <span className="ml-auto text-blue-600 font-semibold">
              2 Response{" "}
            </span>
          </div>

          <div className="ml-6 mt-4 ">
            <div className="flex items-center gap-2 my-3">
              <img
                src={
                  "https://lh3.googleusercontent.com/a/ACg8ocILw63TV-afH3jGeztGcOmiXZbKW-LxGYnfvQqXdfo1ryKj-g=s96-c"
                }
                className="rounded-full w-[40px] h-[40px]"
              />
              <h4 className="mr-auto font-bold">User Name</h4>
              <span>5 Min ago</span>
            </div>
            <div>
              <p>This is the body of comment </p>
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

          <div className="ml-6 border flex items-center gap-2 rounded-lg pr-2 mt-4">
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
  );
}
