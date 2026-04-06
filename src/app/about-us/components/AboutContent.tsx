"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from 'next-intl';
import TextGradientCenter from "@/app/components/TextGradientCenter";

export default function AboutContent() {
    const t = useTranslations('aboutUs.aboutContent');

    return (
        <>
            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 ">
                {/* Left Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* About KORA161 Section */}
                    <div className="font-semibold text-[24px] uppercase text-[#0095E6]">
                    ABOUT KAYA789
                    </div>

                    <div className="space-y-3 text-[#0D0D0D] leading-[22px] mt-3">
                        <div className="text-sm font-inter">
                            <p className="text-[#0D0D0D] font-bold mb-2 ">
                                {t('title')}<br />
                            </p>
                            <p className="text-[#0D0D0D] font-normal md:mr-14">
                                {t('description')}{" "}
                            </p>
                            <p className="text-[#0D0D0D] font-bold">
                                {t('mission')}
                            </p>
                            <p className="text-[#0D0D0D] font-normal">
                                {" "}{t('missionDescription')}{" "}
                            </p>
                            <p className="text-[#0D0D0D] font-bold">
                                {t('vision')}
                            </p>
                            <p className="text-[#0D0D0D] font-normal">
                                {" "}{t('visionDescription')}{" "}
                            </p>
                            <p className="text-[#0D0D0D] font-bold">
                                {t('payment')}
                            </p>
                            <p className="text-[#0D0D0D] font-normal">
                                {" "}{t('paymentDescription')}{" "}
                            </p>
                            <p className="text-[#0D0D0D] font-bold mb-2">
                                {t('products')}<br />
                            </p>
                            <div className="text-[#0D0D0D] font-normal">
                                <div className="flex items-center">
                                    <div className="w-1 h-1 rounded-full bg-[#0D0D0D] mx-2" />{t('sportsLine')}</div>
                                <div className="flex items-center">
                                    <div className="w-1 h-1 rounded-full bg-[#0D0D0D] mx-2" />{t('casinoLine')}</div>
                                <div className="flex items-center">
                                    <div className="w-1 h-1 rounded-full bg-[#0D0D0D] mx-2" />{t('gamesLine')}</div>
                            </div>
                            <p className="text-[#0D0D0D] font-bold my-2">
                                {t('commitments')}
                            </p>
                            <div className="text-[#0D0D0D] font-normal">
                                <div className="flex items-center">
                                    <div className="w-1 h-1 rounded-full bg-[#0D0D0D] mx-2" />
                                    {t('transparencyLine')}</div>
                                <div className="flex items-center">
                                    <div className="w-1 h-1 rounded-full bg-[#0D0D0D] mx-2" />{t('efficiencyLine')}</div>
                                <div className="flex items-center">
                                    <div className="w-1 h-1 rounded-full bg-[#0D0D0D] mx-2" />{t('supportLine')}</div>
                                <div className="flex items-center">
                                    <div className="w-1 h-1 rounded-full bg-[#0D0D0D] mx-2" />{t('technologyLine')}</div>
                            </div>
                            <p className="text-[#0D0D0D] font-bold mt-2">
                                {t('joinUs')}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar - Promotional Image */}
                <div className="lg:col-p-1 md:block hidden">
                    <div className="relative rounded-lg overflow-hidden">
                        <Image
                            src="/asset/banner/big_bets_bigger_win.png"
                            alt="Big Bets Bigger Win"
                            width={1680}
                            height={2273}
                            className="w-full h-auto object-cover"
                        />

                    </div>
                </div>
            </div>
        </>
    );
}