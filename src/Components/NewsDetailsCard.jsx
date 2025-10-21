import React from "react";

const NewsDetailsCard = ({ news }) => {
  console.log(news);
  return (
    <div className="space-y-2">
      <img
        className="w-full h-56 object-cover rounded-lg"
        src={news.image_url}
        alt=""
      />
      <h1 className="font-bold text-2xl">{news.title}</h1>
      <p>{news.details}</p>
    </div>
  );
};

export default NewsDetailsCard;
