import React from "react";

const TopBar = () => {
  return (
    <div className="flex items-center justify-center p-1 bg-[#000000] text-white gap-2 h-12 w-full">
      <p className="">
        Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
      </p>
      <button className="font-bold underline cursor-pointer">ShopNow</button>
      <div className="justify-end absolute right-20">
        <select
          name=""
          id=""
          className="bg-[#000000] text-white border-none outline-none"
        >
          <option value="">English</option>
          <option value="">Hindi</option>
          <option value="">Gujarati</option>
        </select>
      </div>
    </div>
  );
};

export default TopBar;
