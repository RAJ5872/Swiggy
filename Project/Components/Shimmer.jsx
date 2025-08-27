import React from "react";

export default function Shimmer() {
  // Create 12 shimmer cards as placeholders
  return (
    <div className="flex flex-wrap justify-center w-[90%] mx-auto mt-20 gap-5">
      {Array(12).fill("").map((_, index) => (
        <div
          key={index}
          className="p-2 shadow-md rounded-xl w-72 mb-2 animate-pulse"
        >
          {/* Image placeholder */}
          <div className="w-70 h-45 bg-gray-300 rounded-xl"></div>

          <div className="w-[95%] mx-auto mt-3 space-y-3">
            {/* Title placeholder */}
            <div className="h-6 bg-gray-300 rounded w-3/4"></div>

            {/* Rating + time placeholder */}
            <div className="flex gap-3 items-center">
              <div className="h-5 w-12 bg-gray-300 rounded"></div>
              <div className="h-5 w-20 bg-gray-300 rounded"></div>
            </div>

            {/* Cuisine placeholder */}
            <div className="h-5 bg-gray-300 rounded w-full"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
