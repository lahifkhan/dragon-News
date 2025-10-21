import React from "react";
import logoImg from "../assets/logo.png";
import { format } from "date-fns";

const Header = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-1.5">
      <img className="w-[400px]" src={logoImg} alt="" />
      <p className="text-accent">Journalism without Fear or Favour</p>
      <p className="text-accent font-semibold">
        {format(new Date(), "EEEE, LLLL dd , yyyy")}
      </p>
    </div>
  );
};

export default Header;
