"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import Button from "@/app/components/Button";
import { AboutTabKey, useAboutTabStore } from "@/app/zustand/aboutTabStore";
import { cn } from "@/lib/utils";
import AboutContent from "../components/AboutContent";
import PrivacyPolicyContent from "../components/PrivacyPolicyContent";
import TermsConditionContent from "../components/TermsConditionContent";
import Footer from "@/app/components/Footer";
import HeaderTitleMobile from "@/app/components/HeaderTitleMobile";

export default function AboutUsDetailPage() {
    const params = useParams();
    const tab = params?.slug as AboutTabKey;
    const { selected, setSelected: setActiveTab } = useAboutTabStore();

    const t = useTranslations("aboutUs");
    const tabs = [
        { key: "about", label: t('navigation.aboutUs'), },
        { key: "privacyPolicy", label: t('navigation.privacyPolicy'), },
        { key: "termsCondition", label: t('navigation.termsCondition'), },
    ];

    useEffect(() => {
        console.log("tab", tab);
        if(tab){
            setActiveTab(tab);
        }
    }, [tab]);

    useEffect(() => {
    if (typeof window !== 'undefined') {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 10);
    }
}, [selected]);

    return (
        <>
            <div className="md:block hidden bg-[#111111] overflow-x-hidden bg-cover bg-bottom bg-no-repeat" style={{ backgroundImage: "url('/asset/images/bg_userinfo.png')" }}>

                <div className=" w-2/3 mx-auto text-black pt-[106px] overflow-x-hidden pb-6">
                    {/* Header Section */}
                    <div className="flex gap-2 w-fit bg-[#fff] p-1 rounded-lg mt-10 mb-8">
                        {tabs.map((tab) => (
                            <Button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key as AboutTabKey)}
                                variant={'transparent'}
                                style={
                                    selected === tab.key
                                        ? {
                                            background:
                                                'linear-gradient(180deg, #88D3FC, #fff), linear-gradient(270deg, #88D3FC 0%, rgba(136, 211, 252, 0) 55%)',
                                          }
                                        : undefined
                                }
                                className={`flex !w-[200px] items-center px-3 py-2 rounded-[6px] transition-colors !justify-center hover:bg-[#B8E4F4] hover:text-[#0D0D0D] ${
                                    selected === tab.key ? '!text-[#0095E6] !border !border-solid !border-[#0095E6]' : ''
                                }`}
                            >
                                <span className={cn("text-sm font-bold", selected === tab.key ? "text-[#0095E6]" : "text-[#5E5E5E]")}>{tab.label}</span>
                            </Button>
                        ))}
                    </div>

                    {selected === "about" && <AboutContent />}
                    {selected === "privacyPolicy" && <PrivacyPolicyContent />}
                    {selected === "termsCondition" && <TermsConditionContent />}
                </div>
                <Footer />
            </div>
            <div className="md:hidden block bg-[#fff]">
                <HeaderTitleMobile title={selected === "about" ? t("header.about") : selected === "privacyPolicy" ? t("header.privacyPolicy") :  t("header.termsCondition") } />
                <div className=" py-6 px-4 flex h-[calc(100vh-64px)] flex-col overflow-y-auto ">
                    {selected === "about" && <AboutContent />}
                    {selected === "privacyPolicy" && <PrivacyPolicyContent />}
                    {selected === "termsCondition" && <TermsConditionContent />}
                </div>
            </div>
        </>
    );
}