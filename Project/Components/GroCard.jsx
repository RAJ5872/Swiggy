import React from "react";

export default function GroCard({ Grodata }) {
    return (
        <div className="flex-none">
        <a href={Grodata?.action?.link}>
            <img className="w-40 h-50 object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+Grodata?.imageId}
                />
                </a>
                <h2 className="font-bold text-center">{Grodata?.action.text}</h2>
        </div>
    );
}
