import React from "react";
import ReactDOM from "react-dom/client"
import Header from "./Components/Header";
import "./index.css";
import FoodOp from "./Components/FoodOp";
import GroceryOp from "./Components/GroceryOp";
import DineoutOp from "./Components/DineoutOp";
import Restaurant from "./Components/Restaurant";
import { BrowserRouter,Route,Routes } from "react-router";
import Home from "./Components/Home";
import ResMenu from "./Components/ResMenu";
import SecondaryHome from "./Components/SecondaryHome";
import SearchFood from "./Components/Searchfood";
import { store } from "./Stored/Stores";
import {Provider} from "react-redux"
import Checkout from "./Components/Checkout";




function App(){
    return(
        <>
        <Provider store={store}>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home></Home>}></Route>
                <Route element={<SecondaryHome></SecondaryHome>}>
                <Route path="/restaurant" element={<Restaurant></Restaurant>}></Route>
                <Route path="/city/delhi/:id" element={<ResMenu></ResMenu>}></Route>
                <Route path="/city/delhi/:id/search" element={<SearchFood></SearchFood>}></Route>
                </Route>
                <Route path="/Checkout" element={<Checkout></Checkout>}></Route>
            
            </Routes>
        </BrowserRouter>
        </Provider>
           
        
            
        
        </>
    )
}
const reactroot = ReactDOM.createRoot(document.getElementById("root"))
reactroot.render(<App></App>)