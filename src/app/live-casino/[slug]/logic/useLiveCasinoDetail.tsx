'use client'

import useLaunchGame from "@/app/hooks/useLaunchGame";
import { gameAPI } from "@/app/services/game";
import { Game, GamePagination } from "@/app/services/game/type";
import { GAME_CATEGORY } from "@/app/utils/constants";
import { useEffect, useState } from "react";

function useLiveCasinoDetail() {
    const [provider, setProvider] = useState<any>(null);
    const [games,setGames]=useState<Game[]>([])
    const [loading,setLoading]=useState(false)
    const {launchGame}=useLaunchGame()
    const [pagination, setPagination] = useState<GamePagination>({total:0,page:1,size:30,totalPages:0})
    
    const getGames = async (page: number,searchStr?:string) => {
        if(!provider?.providerId){
            setGames([])
            return
        }
        try {
            setLoading(true)
            const resp=await gameAPI.getGames({
            categoryId: GAME_CATEGORY.livecasino,
            providerId: provider?.providerId,
            page: page,
            size: 30,
            search:searchStr
        })
        if(page===1){
            setGames(resp.data??[])
        }else{
            setGames([...games,...resp.data])
        }
            setPagination(resp.pagination)
        } catch (error) {
            console.log("Something went wrong")
        }finally{
            setLoading(false)
        }
    };

    const searchGames=async(searchStr:string)=>{ 
        getGames(1,searchStr)
    };

    const loadMore=async()=>{ 
        getGames(pagination.page+1)
    };

    useEffect(()=>{
        !loading&&getGames(1)
    },[provider])

    return {
        setProvider,
        launchGame,
        getGames,
        loadMore,
        searchGames,
        games,
        loading,
        pagination,
        provider
    };
}

export default useLiveCasinoDetail;