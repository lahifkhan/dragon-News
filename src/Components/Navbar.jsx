import React, { use } from "react";
import { Link, NavLink } from "react-router";
import userImg from "../assets/user.png";
import { Authcontext } from "../Context/AuthContext";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, logOutUser } = use(Authcontext);
  const handleLogOut = () => {
    logOutUser()
      .then(() => toast.warn("Account log out"))
      .catch((err) => toast.warning(err.code));
  };
  return (
    <div className="flex justify-between items-center my-9">
      <div></div>
      <div className="flex gap-2 text-accent">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink>About</NavLink>
        <NavLink to={"/auth"}>Auth</NavLink>
      </div>
      <div className="flex gap-2">
        {user ? (
          <img className="w-12 rounded-full " src={user.photoURL} alt="" />
        ) : (
          <img src={userImg} alt="" />
        )}
        {user ? (
          <button onClick={handleLogOut} className="btn btn-primary">
            LogOut
          </button>
        ) : (
          <Link to={"/auth/login"} className="btn btn-primary">
            LogIn
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
