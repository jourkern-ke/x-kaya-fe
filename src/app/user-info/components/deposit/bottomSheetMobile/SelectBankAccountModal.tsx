"use client";
import React, { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import Image from "next/image";
import { useTranslations } from "next-intl";
import Button from "@/app/components/Button";
import { DepositBank } from "@/app/services/bank/types";
export default function SelectBankAccountModal({ showModal, setShowModal, yourBankAccounts, handleSelectAccountBank, modalRef }: { showModal: boolean, setShowModal: (value: boolean) => void, yourBankAccounts: DepositBank[], handleSelectAccountBank: (account: any) => void, modalRef?: React.RefObject<HTMLDivElement | null> }) {
    const t = useTranslations('userInfo.deposit');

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

    // const getStatusTag = (status?: string) => {
    //     switch (status) {
    //         case "online":
    //             return <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">{t('status.online')}</span>;
    //         case "offline":
    //             return <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">{t('status.offline')}</span>;
    //         case "maintenance":
    //             return <Button variant="gradient" className="rounded-full !h-5">{t('status.maintenance')}</Button>;
    //         default:
    //             return null;
    //     }
    // };
    if (!showModal) return null
    return (<div className="fixed inset-0 z-200 flex items-end justify-center md:hidden">
        <div
            className="absolute inset-0 bg-[#ffffff]/70"
            onClick={() => setShowModal(false)}
        />

        <div ref={modalRef} className="relative bg-[#F2F2F2] border-t-[1px] border-[#464646] w-full max-h-[70vh] rounded-t-2xl overflow-hidden animate-slide-up py-5 pb-8 px-4 gap-5 flex flex-col">
            <div className="flex items-center justify-between ">
                <h3 className="text-black text-base font-bold">{t("selectYourBankAccount")}</h3>
                <button
                    onClick={() => setShowModal(false)}
                    className="text-black"
                >
                    <IoClose className="w-6 h-6" />
                </button>
            </div>

            <div className="overflow-y-auto max-h-[calc(70vh-80px)] space-y-5">
                {yourBankAccounts.map((account) => (
                    <div
                        key={account.bankId}
                        onClick={(e) => {
                            e.stopPropagation();
                            handleSelectAccountBank(account);
                        }}
                        className={`px-4 py-3 cursor-pointer hover:bg-gray-800 ${""
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${""
                                }`}>
                                <Image src={account.bankImageUrl} alt={account.bankName} width={24} height={24} />

                            </div>
                            <div className="">
                                <div className="text-black text-sm">{account.bankName}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>)
}