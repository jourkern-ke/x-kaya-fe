"use client";
import React from "react";
import SportMobile from "../sport/components/SportMobile";

export default function TopSportPage() {

    return (
        <div className="w-full text-white pt-[66px] flex md:hidden flex-col py-3 items-center gap-4 bg-[#004266] min-h-screen">
       <SportMobile/>
        </div>
    );
}

