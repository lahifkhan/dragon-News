import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import { useLoaderData, useNavigate, useParams } from "react-router";

import NewsDetailsCard from "../Components/NewsDetailsCard";
import RightAside from "../Components/RightAside";
import MyContainer from "../Components/Mycontainer";

const NewsDetails = () => {
  const [news, setNews] = useState({});
  const data = useLoaderData();
  const navigate = useNavigate();
  //   console.log(data);
  const { id } = useParams();
  //   console.log(id);

  useEffect(() => {
    const findData = data.find((dt) => dt.id == id);
    setNews(findData);
  }, [data, id]);
  console.log(news);
  return (
    <MyContainer>
      <header>
        <Header></Header>
      </header>
      <h1 className="font-bold text-xl mt-3">Dragon News</h1>
      <main className="grid grid-cols-12 gap-4 mt-8">
        <section className="col-span-9 ">
          <NewsDetailsCard news={news}></NewsDetailsCard>
        </section>
        <section className="col-span-3">
          <RightAside></RightAside>
        </section>
      </main>
      <button
        onClick={() => navigate(`/category/${news.category_id}`)}
        className="btn btn-secondary mt-5"
      >
        All News in Category{" "}
      </button>
    </MyContainer>
  );
};

export default NewsDetails;
