import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import TextGradientCenter from "@/app/components/TextGradientCenter";

export default function TermsConditionContent() {
    const t = useTranslations("aboutUs.termsCondition");

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2 space-y-6">
                 <div className="font-semibold text-[24px] uppercase text-[#0095E6]">
                                    Syarat & Ketentuan
                                </div>

                <div className="space-y-1  text-[#0D0D0D] leading-none mt-3">
                    <div>
                        <h3 className="text-[#0D0D0D] font-bold text-sm mb-2">
                            {t('eligibility.title')}
                        </h3>
                        <div className="text-[#0D0D0D] text-sm">
                            {t('eligibility.content').split('\n').map((line, index) => (
                                <div key={index} className="flex items-center gap-2 ml-2  ">
                                    <span>{line}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-[#0D0D0D] font-bold text-sm mb-2">
                            {t('legalCompliance.title')}
                        </h3>
                        <div className="text-[#0D0D0D] text-sm">
                            {t('legalCompliance.content').split('\n').map((line, index) => (
                                <div key={index} className="flex items-center gap-2 ml-2  ">
                                    <span className="text-lg font-bold text-[#0D0D0D] ">•</span>
                                    <span>{line.replace('• ', '')}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-[#0D0D0D] font-bold text-sm mb-2">
                            {t('userResponsibility.title')}
                        </h3>
                        <p className="text-[#0D0D0D] text-sm mb-2">
                            {t('userResponsibility.subtitle')}
                        </p>
                        <div className="text-[#0D0D0D] text-sm">
                            {t('userResponsibility.content').split('\n').map((line, index) => (
                                <div key={index} className="flex items-center gap-2 ml-2  ">
                                    <span className="text-lg font-bold text-[#0D0D0D] ">•</span>
                                    <span>{line.replace('• ', '')}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                            <h3 className="text-[#0D0D0D] font-bold text-sm mb-2">
                            {t('accountRegistration.title')}
                        </h3>
                        <div className="text-[#0D0D0D] text-sm">
                            {t('accountRegistration.content').split('\n').map((line, index) => (
                                <div key={index} className="flex items-center gap-2 ml-2  ">
                                    <span className="text-lg font-bold text-[#0D0D0D] ">•</span>
                                    <span>{line.replace('• ', '')}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-[#0D0D0D] font-bold text-sm mb-2">
                            {t('ourCommitment.title')}
                        </h3>
                        <div className="text-[#0D0D0D] text-sm">
                            {t('ourCommitment.content').split('\n').map((line, index) => (
                                <div key={index} className="flex items-center gap-2 ml-2  ">
                                    <span className="text-lg font-bold text-[#0D0D0D] ">•</span>
                                    <span>{line.replace('• ', '')}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-[#0D0D0D] font-bold text-sm mb-2">
                            {t('contentOwnership.title')}
                        </h3>
                        <div className="text-[#0D0D0D] text-sm">
                            {t('contentOwnership.content').split('\n').map((line, index) => (
                                <div key={index} className="flex items-center gap-2 ml-2  ">
                                    <span className="text-lg font-bold text-[#0D0D0D] ">•</span>
                                    <span>{line.replace('• ', '')}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="lg:col-span-1 order-first lg:order-last md:block hidden">
                <div className="relative rounded-lg overflow-hidden">
                    <Image
                        src="/asset/about/terms_condition.png"
                        alt="banner_term_condition"
                        width={1680}
                        height={2273}
                        className="w-full h-auto object-cover"
                    />
                </div>
            </div>
        </div>
    );
}