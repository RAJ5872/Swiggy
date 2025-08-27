import React from "react";

export default function Dinecard({ RestData }) {
  return (
    <div className="max-w-sm flex-none">
    <a target="_blank" href={RestData.cta.link}>
      <div className="relative">
        {/* Image */}
        <img
          className="w-80 h-50 object-cover rounded-xl"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            RestData?.info?.mediaFiles[0]?.url
          }
          alt={RestData?.info?.name}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent rounded-xl"></div>

        {/* Text content */}
        <p className="absolute left-2 bottom-2 text-xl text-white font-semibold">
          {RestData?.info?.name}
        </p>
        <p className="absolute right-2 bottom-2 text-xl text-white font-semibold">
          ⭐ {RestData?.info?.rating?.value}
        </p>
      </div>
      </a>
    </div>
  );
}
