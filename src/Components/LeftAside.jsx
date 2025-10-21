import React, { Suspense } from "react";
import Categories from "./Categories";
const categoriesPromise = fetch("/categories.json").then((res) => res.json());
const LeftAside = () => {
  return (
    <div>
      <h1 className="font-bold text-xl">All Category</h1>

      <Suspense fallback={<p>loading...</p>}>
        <Categories categoriesPromise={categoriesPromise}></Categories>
      </Suspense>
    </div>
  );
};

export default LeftAside;
