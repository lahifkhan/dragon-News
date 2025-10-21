import React from "react";
import { Outlet } from "react-router";
import Header from "../Components/Header";
import Marque from "../Components/Marque";
import MyContainer from "../Components/Mycontainer";
import Navbar from "../Components/Navbar";
import LeftAside from "../Components/LeftAside";
import RightAside from "../Components/RightAside";

const Layouts = () => {
  return (
    <div>
      <header>
        <Header></Header>
        <MyContainer>
          <Marque></Marque>
          <nav>
            <Navbar></Navbar>
          </nav>
        </MyContainer>
      </header>
      <MyContainer>
        <main className="grid grid-cols-12 gap-10">
          <section className="left-aside col-span-3">
            <LeftAside></LeftAside>
          </section>
          <section className="main col-span-6">
            <Outlet></Outlet>
          </section>
          <section className="right-aside col-span-3">
            <RightAside></RightAside>
          </section>
        </main>
      </MyContainer>
    </div>
  );
};

export default Layouts;
