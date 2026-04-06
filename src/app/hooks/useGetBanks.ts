'use client'

import { useEffect, useState } from "react";
import { userAPI } from "../services/user";
import { useBanksStore } from "../zustand/banksStore";

function useGetBanks() {
    const [loading, setLoading] = useState(false)
    const { banks, setBanks } = useBanksStore()
    useEffect(() => {
        if(loading) return;
        if (!banks || banks.length === 0) {
            fetchBanks();
        }
    }, [])

    const fetchBanks = async () => {
        try {
            setLoading(true)
            const res = await userAPI.getBanks();
            setBanks(Array.isArray(res?.banks) ? res.banks : [])
        } catch (error) {
            console.log("get banks", error)
            setBanks([])
        } finally {
            setLoading(false)
        }
    }

    return { banks,fetchBanks,loading }
}
export default useGetBanks