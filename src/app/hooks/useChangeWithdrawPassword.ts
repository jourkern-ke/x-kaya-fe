'use client'

import { useState } from "react";
import { toastCustom } from "../components/toast/custom";
import { useTranslations } from "next-intl";
import { ChangeWithdrawPasswordRequest } from "../services/user/types";
import { userAPI } from "../services/user";

function useChangeWithdrawPassword() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const t = useTranslations('userInfo.changePassword');

    const changeWithdrawPassword = async (data: ChangeWithdrawPasswordRequest) => {
        try {
            setLoading(true);
            setError(null);
            const res = await userAPI.changeWithdrawPassword(data);
            toastCustom.success(t('changeWithdrawPasswordSuccess'));
            return res;
        } catch (error: any) {
            const errorMessage = error?.response?.data?.message ||error?.message || t('changeWithdrawPasswordError');
            setError(errorMessage);
            toastCustom.error(errorMessage);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    return {
        changeWithdrawPassword,
        loading,
        error,
        clearError: () => setError(null)
    };
}

export default useChangeWithdrawPassword;