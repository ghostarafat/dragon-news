import React from "react";
import { CiBookmark } from "react-icons/ci";
import { FaRegEye, FaShareAlt, FaStar } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const { title, rating, total_view, author, thumbnail_url, details } = news;

  const publishedDate = new Date(author.published_date).toLocaleDateString(
    "en-GB",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <div className="card bg-base-100 shadow-md  border-gray-200 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-base-200">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-sm">{author.name}</h3>
            <p className="text-xs text-gray-500">{publishedDate}</p>
          </div>
        </div>
        <button className="  text-gray-500 hover:text-primary flex gap-1">
          {" "}
          <CiBookmark />
          <FaShareAlt />
        </button>
      </div>

      {/* Title */}
      <div className="px-4">
        <h2 className="font-bold text-lg text-gray-800 leading-snug">
          {title}
        </h2>
      </div>

      {/* Thumbnail */}
      <figure className="px-4 pt-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-xl w-full object-cover"
        />
      </figure>

      {/* Details */}
      <div className="px-4 py-2">
        <p className="text-sm text-gray-600">
          {details.length > 200 ? details.slice(0, 200) + "... " : details}
          <span className="link link-primary">Read More</span>
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 pb-3 mt-2">
        <div className="flex items-center text-warning">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={`${
                i < Math.round(rating.number)
                  ? "text-orange-400"
                  : "text-gray-300"
              }`}
            />
          ))}
          <span className="ml-2 font-medium text-gray-600">
            {rating.number.toFixed(1)}
          </span>
        </div>
        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <FaRegEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
