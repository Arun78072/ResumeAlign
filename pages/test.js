import React, { useState } from "react";

import { signIn } from "next-auth/react";

const SignIn = () => {
  const [email, setEmail] = useState("");

  const handleEmailSignUp = (e) => {
    e.preventDefault();
    signIn("email", { email });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 ">
      <div className="bg-gray p-8 rounded-lg shadow-md max-w-sm bg-[#D9D9D9] w-full">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Create an account
        </h2>
        <p className="text-center text-base font-normal text-gray-600 mb-8">
          Enter your email to sign up for this app
        </p>
        <form onSubmit={handleEmailSignUp}>
          <input
            type="email"
            placeholder="email@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 px-2 py-3 w-96 mb-4 border border-gray-300 rounded-md focus:outline-none placeholder:text-[#828282] border-[#E0E0E0] w-full"
          />

          <button
            type="submit"
            className="w-full px-2 py-3 w-96 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition mb-6"
          >
            Sign up with email
          </button>
        </form>

        <div className="flex items-center justify-center mb-6">
          <span className="border-t border-gray-300 flex-grow bg-[#E6E6E6] border-[#E6E6E6] "></span>
          <span className="mx-4 text-[#828282]">or continue with</span>
          <span className="border-t border-gray-300 flex-grow bg-[#E6E6E6]  border-[#E6E6E6] "></span>
        </div>

        <button
          onClick={() => signIn("google")}
          className="w-full relative py-3 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-100 transition bg-[#EEEEEE]"
        >
          <img
            src="/assets/googl2.png"
            alt="Google"
            className="w-5 h-5 ml-2 absolute left-4"
          />
          <span className="mx-auto">Google</span>
        </button>

        <p className="text-center text-sm text-gray-500 mt-8">
          By clicking continue, you agree to our{" "}
          <a href="#" className="text-black underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-black underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignIn;