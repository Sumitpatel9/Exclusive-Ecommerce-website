import { Smartphone } from "lucide-react";
import React from "react";

const BrowseByCategory = ({ icon, name }) => {
  return (
    <div className="hover:bg-[#DB4444] hover:text-white transition cursor-pointer">
      <div className="h-[145px] w-[170px] border-2 border-gray-400 flex flex-col items-center justify-center gap-4">
        {icon}
        <p className="text-sm font-medium">{name}</p>
      </div>
    </div>
  );
};

export default BrowseByCategory;
