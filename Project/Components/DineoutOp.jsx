import React from "react"
import {dineoutdetails} from "../Utils/DineOutData"
import Dinecard from "./Dinecard"
export default function DineoutOp(){
    return(
        <div className="w-[80%] mx-auto mt-20 mb-20">
        <p className="text-3xl font-bold">Discover  best restaurants on Dineout</p>
        <div className="flex flex-nowrap overflow-x-auto mt-5 gap-4">
        {
            dineoutdetails.map((RestData)=><Dinecard key={RestData?.info?.id} RestData={RestData}></Dinecard>)
        }

        </div>

        </div>
    )
}