import { baseUrl } from "@/utils";
import axios from "axios";
import React from "react";

export default function Wallet() {
  const activateWallet = async () => {
    try {
      const response = await axios.get(
        `${baseUrl}/api/wallet/activate_wallet`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("response ====>", response);
      if (response.status == 200) {
      }
    } catch (e) {
      console.log(e);
    } finally {
    }
  };
  return (
    <div>
      <button
        onClick={() => {
          activateWallet();
        }}
        className={`bg-black text-white max-w-[400px] w-fit my-3 py-2 px-3 rounded-lg`}
      >
        Activate Wallet
      </button>
    </div>
  );
}
