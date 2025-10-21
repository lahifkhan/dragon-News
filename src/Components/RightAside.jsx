import React from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

const RightAside = () => {
  return (
    <div>
      <h1 className="font-bold">Login with</h1>

      <div className="flex flex-col gap-3 mt-8 ">
        <button className="btn btn-outline btn-secondary w-full flex gap-2">
          <FcGoogle size={24} />
          LogIn with Google
        </button>
        <button className="btn btn-outline btn-primary w-full flex gap-2">
          <FaGithub size={24} />
          LogIn with Github
        </button>
      </div>
    </div>
  );
};

export default RightAside;
