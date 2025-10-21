import React from "react";
import Header from "../Components/Header";
import { Outlet } from "react-router";
import Navbar from "../Components/Navbar";
import MyContainer from "../Components/Mycontainer";

const AuthLayout = () => {
  return (
    <MyContainer>
      <div>
        <header>
          <Navbar></Navbar>
        </header>

        <main>
          <Outlet></Outlet>
        </main>
      </div>
    </MyContainer>
  );
};

export default AuthLayout;
