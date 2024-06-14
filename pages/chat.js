import { BsMic } from "react-icons/bs";
import { RiImageLine } from "react-icons/ri";
import { FiSmile } from "react-icons/fi";
export default function Chat() {
  return (
    <main>
      <section className="w-full mt-32 my-5">
        <div className="max-w-screen-lg mx-auto">
          <h1 className="font-semibold ml-6 text-3xl">Chat</h1>
          <div className="p-3">
            <span className="text-center text-[#828282] block text-base">
              Nov 30, 2023, 9:41 AM
            </span>
            <div className="bg-black text-white max-w-[400px] w-fit ml-auto my-3 p-3 rounded-custom1">
              What is the definition of KYC?
            </div>
            <div className="bg-[#E0E0E0] text-[#000] max-w-[400px] w-fit my-3 p-3 rounded-custom">
              KYC Stands for Know Your Customer
            </div>
          </div>
          <div className="border flex items-center gap-2 rounded-lg overflow-hidden pr-2">
            <input type="text" className="p-2 grow" placeholder="Enter your message"/>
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
