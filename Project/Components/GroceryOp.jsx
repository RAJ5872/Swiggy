import React from "react";

import {imageGridCards} from "../Utils/Grocery";
import GroCard from "./GroCard";

export default function GroceryOp() {
    return (
        <div className="mt-20 w-[80%] container mx-auto">
            <h1 className="text-2xl font-bold">Shop Groceries on Instamart</h1>
            <div className=" container mx-auto flex flex-nowrap overflow-x-auto mt-5  gap-3">
           {imageGridCards.map((Grodata, index) => (
  <GroCard key={index} Grodata={Grodata} />
))}

        </div>
        </div>
        
    );
}
