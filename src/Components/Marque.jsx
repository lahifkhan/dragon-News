import React from "react";
import Marquee from "react-fast-marquee";

const Marque = () => {
  return (
    <div className="flex my-14">
      <button className=" btn btn-secondary">Latest</button>
      <Marquee>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Deleniti
          enim rem iste ipsa quas nesciunt cum quasi beatae iusto velit.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Deleniti
          enim rem iste ipsa quas nesciunt cum quasi beatae iusto velit.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Deleniti
          enim rem iste ipsa quas nesciunt cum quasi beatae iusto velit.
        </p>
      </Marquee>
    </div>
  );
};

export default Marque;
