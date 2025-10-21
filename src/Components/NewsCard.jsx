import { format } from "date-fns";
import React from "react";
import { FaBookmark, FaRegEye, FaShareAlt, FaStar } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    id,
    title,
    author,
    rating,
    total_view,
    thumbnail_url,
    details,
    tags,
  } = news;

  // Format published date using date-fns
  const publishedDate = format(new Date(author.published_date), "MMMM d, yyyy");
  return (
    <div className="card bg-base-100 shadow-md  rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex justify-between bg-base-300 items-center p-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-contain"
          />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">{publishedDate}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-gray-500 text-lg">
          <FaBookmark className="cursor-pointer hover:text-primary" />
          <FaShareAlt className="cursor-pointer hover:text-primary" />
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <h2 className="text-lg font-bold mb-3">{title}</h2>
        <figure className="mb-3">
          <img
            src={thumbnail_url}
            alt={title}
            className="w-full h-56 object-cover rounded-lg"
          />
        </figure>

        <p className="text-gray-600 text-sm leading-relaxed mb-2">
          {details.slice(0, 200)}...
          <Link
            to={`/news-details/${id}`}
            className="text-secondary font-semibold cursor-pointer ml-1"
          >
            Read More
          </Link>
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full hover:bg-primary hover:text-white transition"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center px-4 py-3 border-t text-sm">
        <div className="flex items-center text-orange-400 gap-1">
          {[...Array(Math.round(rating.number))].map((_, i) => (
            <FaStar key={i} />
          ))}
          <span className="text-gray-700 ml-1">{rating.number}</span>
        </div>

        <div className="flex items-center text-gray-500 gap-1">
          <FaRegEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
