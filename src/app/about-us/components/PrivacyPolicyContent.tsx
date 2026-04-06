import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import TextGradientCenter from "@/app/components/TextGradientCenter";

export default function PrivacyPolicyContent() {
    const t = useTranslations("aboutUs.privacyPolicy");

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 ">
            <div className="lg:col-span-2 space-y-6 ">
                <div className="font-semibold text-[24px] uppercase text-[#0095E6]">
                    Kebijakan Privasi
                </div>

                <p className="text-[#0D0D0D]  text-sm  whitespace-pre-line mt-3">
                    {t('intro')}
                </p>

                <div className="space-y-1">
                    <div>
                        <h3 className="text-sm  font-semibold text-[#0D0D0D] mb-2">
                            {t('dataSecurity.title')}
                        </h3>
                        <div className="text-[#0D0D0D]  text-sm  whitespace-pre-line ">
                            <style jsx>{`
                                p {
                                    line-height: 1.2;
                                }
                                p::before {
                                    content: none;
                                }
                            `}</style>
                            {t('dataSecurity.content').split('\n').map((line, index) => (
                                <div key={index} className="flex items-center gap-2 ml-2">
                                    <span className="text-lg font-bold text-[#0D0D0D]  ">•</span>
                                    <span>{line.replace('• ', '')}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm  font-semibold text-[#0D0D0D] mb-2">
                            {t('dataUsage.title')}
                        </h3>
                        <div className="text-[#0D0D0D]  text-sm">
                            {t('dataUsage.content').split('\n').map((line, index) => (
                                <div key={index} className="flex items-center gap-2 ml-2">
                                    <span className="text-lg font-bold text-[#0D0D0D]  ">•</span>
                                    <span>{line.replace('• ', '')}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm  font-semibold text-[#0D0D0D] mb-2">
                            {t('disclaimer.title')}
                        </h3>
                        <div className="text-[#0D0D0D]  text-sm">
                            {t('disclaimer.content').split('\n').map((line, index) => (
                                <div key={index} className="flex items-center gap-2 ml-2">
                                    <span className="text-lg font-bold text-[#0D0D0D]  ">•</span>
                                    <span>{line.replace('• ', '')}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <h3 className="text-sm  font-semibold text-[#0D0D0D] mb-2">
                        {t('byUsing')}
                    </h3>
                </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-1 order-first lg:order-last md:block hidden">
                <div className="relative rounded-lg overflow-hidden">
                    <Image
                        src="/asset/about/privacy_policy.png"
                        alt="banner_privacy_policy"
                        width={1680}
                        height={2273}
                        className="w-full h-auto object-cover"
                    />

                </div>
            </div>
        </div>
    );
}
