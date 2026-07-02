import React from "react";

const Card = ({ img, title, price, oldPrice, rating, reviews }) => {
  return (
    <div className="w-[230px] h-[350px]">
      <div className="w-[230px] h-[250px] rounded-[4px] bg-gray-100 flex items-center justify-center">
        <img
          src={img}
          alt={title}
          className="object-cover w-[190px] h-[180px]"
        />
      </div>

      <div className="p-3">
        <p className="text-sm font-semibold">{title}</p>

        <span className="text-sm italic mr-5">${price}</span>
        <span className="text-gray-500 line-through italic">
          ${oldPrice}
        </span>

        <p className="text-sm">
          {"⭐".repeat(rating)}
          <span className="text-gray-500"> ({reviews})</span>
        </p>
      </div>
    </div>
  );
};

export default Card;