import React, { useState , useEffect} from "react";
import UploadImage from "./UploadImage";
// import logo , ""
const Header = () => {
    const [user , setUser] = useState([])
    useEffect(() => {
        setUser(JSON.parse(localStorage.getItem("user")))
    }, []); 
  return (
    <header class="w-full bg-white text-[#065C5C] border-b-1 border-gray-300 px-10 h-[75px] fixed top-0  ">
      <div class="flex items-center justify-between h-full flex-wrap gap-4">
        <div class="w-full md:w-auto flex-1">
          <input
            type="text"
            placeholder="Search..."
            class="w-full md:w-64 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#065C5C]"
          />
        </div>

        <div class="flex items-center gap-4">
          <button class="relative">
            <i class="fas fa-bell text-[#065C5C] text-xl"></i>
            <span class="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
            <UploadImage/>
          <span class="hidden md:block text-2xl capitalize font-bold">{user.name}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
