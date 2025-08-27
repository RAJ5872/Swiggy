import Header from "./Header";
import FoodOp from "./FoodOp";
import GroceryOp from "./GroceryOp";
import DineoutOp from "./DineoutOp";
import React from "react";

export default function Home() {
  return (
    <>
      <Header />
      <FoodOp />
      <GroceryOp />
      <DineoutOp />
    </>
  );
}
