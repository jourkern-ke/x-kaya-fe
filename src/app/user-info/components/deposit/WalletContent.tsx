import React from "react";
import { IoMdCog } from "react-icons/io";
import { useTranslations } from "next-intl";

export default function WalletContent({ routeHistory }: { routeHistory: () => void }) {
  const t = useTranslations('userInfo.deposit');

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
      <div className="mb-5">
        <IoMdCog className="w-7 h-7 text-gray-400 animate-spin" />
      </div>
      <h2 className="text-white text-sm font-bold mb-4 text-center">
        {t('maintenanceTitle')}
      </h2>
      <p className="text-gray-400 text-xs text-center max-w-md leading-relaxed">
        {t('maintenanceDescription')}
      </p>
    </div>
  );
} 