import React from "react";
import instaimg from "../assets/instamain.webp";
import instalogo from "../assets/instalogo.png";

const Login = () => {
  return (
    <div className="w-screen h-screen flex">
      <div className="flex-1 flex flex-col justify-center items-center border-r-4 border-gray-200">
        <h1 className="text-5xl text-center font-semibold leading-22">
          See everyday moments from <br /> your{" "}
          <span className="text-transparent bg-linear-to-r from-[#f4781f] to-[#f948f6] bg-clip-text">
            close friends
          </span>
          .
        </h1>
        <img className="w-xl" src={instaimg} alt="instagram image" />
      </div>

      <div className="flex-1 flex flex-col justify-center items-center">
        <form className="flex flex-col justify-center items-center">
          <img className="w-[100px]" src={instalogo} alt="instagram logo" />
          <h1 className="text-5xl text-center font-semibold leading-22 mb-8">
            Get the full experience with <br /> the tablet app
          </h1>
          <label className="text-start w-full font-semibold">
            Log into Instagram
          </label>
          <input
            className="mt-5 p-3.5 w-full border-1 border-gray-300 rounded-[15px] placeholder:text-gray-600"
            type="email"
            placeholder="Mobile number,username or email"
          />
          <input
            className="mt-3.5 p-3.5 w-full border-1 border-gray-300 rounded-[15px] placeholder:text-gray-600"
            type="password"
            placeholder="password"
          />
          <button className="bg-blue-600 w-full p-2.5 hover:cursor-pointer rounded-[30px] text-white mt-5 font-semibold hover:bg-[#0e3ad9] transition-all">
            Log in
          </button>
          <p className="text-gray-600 mt-4">
            Don't have an account ?{" "}
            <span className="text-blue-600 cursor-pointer hover:underline">
              Sign up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
