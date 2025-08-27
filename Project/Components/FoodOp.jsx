import React from "react";
import FoodCard from "./FoodCard";
import { imgoffood } from "../Utils/FoodCart";

export default function FoodOp() {
    return (
        <>
            <div className="w-[80%] container mx-auto flex flex-wrap mt-20 gap-3">
           {imgoffood.map((fooddata, index) => (
  <FoodCard key={index} fooddata={fooddata} />
))}

        </div>
        </>
        
    );
}
