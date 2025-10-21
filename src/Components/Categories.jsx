import React, { use } from "react";
import { NavLink } from "react-router";

const Categories = ({ categoriesPromise }) => {
  const categoryData = use(categoriesPromise);
  return (
    <div className="flex flex-col gap-3 mt-8">
      {categoryData.map((cat) => (
        <NavLink
          key={cat.id}
          to={`/category/${cat.id}`}
          className={"btn bg-base-100 hover:bg-base-300 justify-start"}
        >
          {cat.name}
        </NavLink>
      ))}
    </div>
  );
};

export default Categories;
