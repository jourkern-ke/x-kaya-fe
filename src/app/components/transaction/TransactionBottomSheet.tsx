"use client";
import React, { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import Image from "next/image";
import { bottomSheetTransactionStore } from "@/app/zustand/bottomSheetTransactionStore";
import { useTranslations } from "next-intl";
import { methodsDeposit } from "@/app/user-info/components/Deposit";
import { methodsWithdraw } from "@/app/user-info/components/WithdrawAccount";
import { useMethodDepositSelectedStore } from "@/app/zustand/methodDepositSelectedStore";
import { useRouter } from "next/navigation";

const tabs = [
    { key: "deposit", label: "Deposit" },
    { key: "withdraw", label: "Withdraw" },
]

export default function TransactionBottomSheet() {
    const { showModal, setShowModal, selectionTab, setSelectionTab } = bottomSheetTransactionStore();
    const router = useRouter();

    const t = useTranslations('Transaction');
    const tDeposit = useTranslations('userInfo.deposit');
    const { methodSelected, setMethodSelected } = useMethodDepositSelectedStore();

    useEffect(() => {
        if (showModal) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [showModal]);

    const tWithdraw = useTranslations('userInfo.withdrawAccount');

    const handleDepositClick = (method: any) => {
        if (method.key === "bank") {
            setMethodSelected("bank")
        } else if (method.key === "qrcode") {
            setMethodSelected("qrcode")
        } else if (method.key === "ewallet") {
            setMethodSelected("ewallet")
        } else if (method.key === "wallet") {
            setMethodSelected("wallet")
        }
        setShowModal(false)
        router.push("/deposit")
    };

    const handleWithdrawClick = (method: any) => {
        setShowModal(false)
        router.push("/withdraw");
    };


    if (!showModal) return null
    return (<div className="fixed inset-0 z-200 flex items-end justify-center md:hidden">
        <div
            className="absolute inset-0 bg-black/70"
            onClick={() => setShowModal(false)}
        />

        <div className="relative bg-[#1a1a1a] border-t-[1px] border-[#464646] w-full max-h-[70vh] rounded-t-2xl overflow-hidden animate-slide-up py-5 mb-[62px] px-4 gap-5 flex flex-col">
            <div className="flex items-center justify-between ">
                <h3 className="text-[#FFF29C] text-base font-bold">{t("title")}</h3>
                <button
                    onClick={() => setShowModal(false)}
                    className="text-white"
                >
                    <IoClose className="w-6 h-6" />
                </button>
            </div>

            <div className="overflow-y-auto max-h-[calc(70vh-80px)] space-y-5">
                <div className="bg-[#060606] p-1 rounded-lg flex w-full">
                    {tabs.map((tab) => <button
                        key={tab.key}
                        onClick={() => setSelectionTab(tab.key)}
                        className={`flex flex-1 items-center justify-center text-sm h-10 rounded-[6px] transition-colors ${selectionTab === tab.key
                            ? "text-yellow-200 font-bold"
                            : "text-white"
                            }`}
                        style={{
                            background:
                                selectionTab === tab.key ? "linear-gradient(270deg, #2F291A70 0%, #2A2416 50%, #2F291A70 100%)" : "transparent",
                        }}
                    >
                        {tab.label}
                    </button>)}
                </div>
                <>
                    {selectionTab === "deposit" && <>
                        <div className="text-gray-400 text-sm w-full text-center mb-9">
                            {tDeposit("pleaseSelectMethod")}
                        </div>
                        <div className="grid grid-cols-3 gap-2.5">
                            {methodsDeposit.map((method) =>
                                <div key={method.key}
                                    onClick={() => { handleDepositClick(method) }}
                                    className="flex flex-col items-center gap-2.5 p-2 bg-[#FFFFFF0D] rounded-lg">
                                    <Image src={method.icon} alt={method.label} width={28} height={28} />
                                    <div className="text-start">
                                        <p className="text-gray-400 text-xs font-semibold">{tDeposit(method.label)}</p>
                                    </div>
                                </div>)}
                        </div>
                    </>}
                    {selectionTab === "withdraw" && <>
                        <div className="text-gray-400 text-sm w-full text-center mb-9">
                            {tWithdraw("pleaseSelectMethod")}
                        </div>
                        <div className="grid grid-cols-3 gap-2.5">
                            {methodsWithdraw.map((method) =>
                                <div
                                    key={method.key}
                                    onClick={() => { handleWithdrawClick(method) }}
                                    className="flex flex-col items-center gap-2.5 p-2 bg-[#FFFFFF0D] rounded-lg">
                                    <Image src={method.icon} alt={method.label} width={28} height={28} />
                                    <div className="text-start">
                                        <p className="text-gray-400 text-xs font-semibold">{tWithdraw(method.label)}</p>
                                    </div>
                                </div>)}
                        </div>
                    </>}
                </>

            </div>
        </div>
    </div>)
}