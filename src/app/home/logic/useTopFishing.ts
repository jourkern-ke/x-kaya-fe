'use client'

import useLaunchGame from "@/app/hooks/useLaunchGame";
import { gameAPI } from "@/app/services/game";
import { Game } from "@/app/services/game/type";
import { GAME_CATEGORY } from "@/app/utils/constants";
import { useEffect, useState } from "react";

function useTopFishing() {
    const [topFishing,setTopFishing]=useState<Game[]>([])
    const [loading,setLoading]=useState(false)
    const {launchGame}=useLaunchGame()
    
    const getGames = async (size: number) => {
        try {
            setLoading(true)
            const resp=await gameAPI.getGames({
            categoryId: GAME_CATEGORY.fishing,
            page: 1,
            size: size
        })
            setTopFishing(resp.data??[])
        } catch (error) {
            console.log("Something went wrong")
        }finally{
            setLoading(false)
        }
    };

    useEffect(()=>{
        !loading&&topFishing.length===0&&getGames(24)
    },[])

    return {
        launchGame,
        getGames,
        topFishing,
        setTopFishing,
        loading,
    };
}

export default useTopFishing;