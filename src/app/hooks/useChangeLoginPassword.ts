'use client'

import { useState } from "react";
import { toastCustom } from "../components/toast/custom";
import { useTranslations } from "next-intl";
import { ChangePasswordRequest } from "../services/user/types";
import { userAPI } from "../services/user";
import { useAuth } from "../providers/AuthProvider";



function useChangeLoginPassword() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const t = useTranslations('userInfo.changePassword');
    const { logout } = useAuth()

    const changePassword = async (data: ChangePasswordRequest) => {
        try {
            setLoading(true);
            setError(null);
            const res = await userAPI.changePassword(data);
            // toastCustom.success(t('changePasswordSuccess'));
            logout()
            return res;
        } catch (error: any) {
            console.error("changePassword error", error);
            const errorMessage = error?.response?.data?.message || error?.message || t('changePasswordError');
            setError(errorMessage);
            toastCustom.error(errorMessage);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    return {
        changePassword,
        loading,
        error,
        clearError: () => setError(null)
    };
}

export default useChangeLoginPassword;