'use client'

import { useState } from "react";
import { userAPI } from "../services/user";
import { AddBankAccountRequest } from "../services/user/types";
import { toastCustom } from "../components/toast/custom";
import { useTranslations } from "next-intl";
import { useAuth } from "../providers/AuthProvider";

function useAddBankAccount() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const t = useTranslations('addbankaccount');
    const { getUserInfo } = useAuth()

    const addBankAccount = async (data: AddBankAccountRequest) => {
        try {
            setLoading(true);
            setError(null);
            const res = await userAPI.addBankAccount(data);
            if (res.userBank.user_id) {
                getUserInfo()
            }
            toastCustom.success(t('addBankAccountSuccess'));
            return res;

        } catch (error: any) {
            console.error("addBankAccount error", error);
            const errorMessage = error.message|| t('addBankAccountError');
            setError(errorMessage);
            toastCustom.error(errorMessage);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    return {
        addBankAccount,
        loading,
        error,
        clearError: () => setError(null)
    };
}

export default useAddBankAccount;