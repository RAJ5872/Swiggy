import React from "react";
import { useSelector } from "react-redux"
import { Link } from "react-router";

export default function RestHeader() {
   const counter = useSelector(state=> state.cartslice.count);
  return (
    <header className="flex justify-between items-center px-8 py-5 shadow-md bg-white">
      <div className="flex items-center gap-8">

        <div>
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png"
            alt="Logo"
            className="h-10"
          />
        </div>

        <div className="flex flex-col">
          <span className="font-bold text-lg text-gray-900">Other</span>
          <span className="text-base text-gray-600">Delhi, India ▼</span>
        </div>
      </div>

      <nav className="flex items-center gap-8 text-gray-800 font-semibold text-lg">
        <span className="cursor-pointer hover:text-orange-500">Corporate</span>
        <span className="cursor-pointer hover:text-orange-500">Search</span>
        <span className="cursor-pointer hover:text-orange-500">Offers</span>
        <span className="cursor-pointer hover:text-orange-500">Help</span>
        <span className="cursor-pointer hover:text-orange-500">Sign In</span>
        <Link to="/Checkout">
        <span className="cursor-pointer hover:text-orange-500">Cart  {`(${counter})`}</span>
        </Link>
      </nav>
    </header>
  );
}
