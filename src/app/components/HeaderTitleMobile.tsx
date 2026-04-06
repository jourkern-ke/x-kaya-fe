"use client";

import { useRouter } from "next/navigation";
import React from "react";
import { GoArrowLeft } from "react-icons/go";

export default function HeaderTitleMobile({ title, backUrl }: { title: string, backUrl?: string }) {
    const router = useRouter();

    const handleBack = () => {
        if (backUrl) {
            router.push(backUrl);
        } else {
            router.back();
        }
    };

    return <div className="flex justify-center max-w-2xl h-[64px] sticky z-200 top-0 bg-[#16130C] rounded-b-lg " >
        <div className="text-[#0095E6] w-full h-full flex items-center justify-between border-b border-[#0095E6]" style={{ background: 'linear-gradient(180deg, #88D3FC, #fff), linear-gradient(270deg, #88D3FC 0%, rgba(136, 211, 252, 0) 55%)' }}>
            <button
                className="p-3 text-[#fff]"
                onClick={handleBack}
            >
            <GoArrowLeft className="w-5 h-5 text-[#0095E6]" />
            </button>
            <p className="text-base font-semibold ">
                {title}
            </p>
            <div className=" w-12" />
        </div>
    </div>
}