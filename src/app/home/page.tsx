'use client';

import { GAME_PROVIDER_ID, MENU_GAME_CATEGORY } from '../utils/constants';
import HomeDesktop from './components/HomeDesktop';
import HomeMobile from './components/HomeMobile';

const categories = [
  {
    id: 'slots',
    name: 'SLOTS',
    // image: 'https://cdn-du.testingsystem.xyz/asset/category/slots.png',
    image: '/asset/category/mega_gacor.png',
    url: '/slots',
  },
  {
    id: 'live-casino',
    name: 'LIVE CASINO',
    subtitle: 'BIG BETS - BIGGER WIN',
    // image: 'https://cdn-du.testingsystem.xyz/asset/category/live_casino.png',
    image: '/asset/category/live_casino_pc.png',
    url: '/live-casino',
  },
  {
    providerId: GAME_PROVIDER_ID.lottery,
    id: 'lottery',
    name: 'LOTTERY',
    image: '/asset/category/lottery_pc.png',
    url: '/lottery',
    // disabled: true,
  },
  {
    id: 'sport',
    name: 'SPORT',
    subtitle: 'TOP 1 SPORTS BETTING',
    // image: 'https://cdn-du.testingsystem.xyz/asset/category/sport.png',
    image: '/asset/category/sport_pc.png',
    url: '/sport',
  },
  {
    providerId: MENU_GAME_CATEGORY.cockfight,
    id: 'cock-fight',
    name: 'COCK FIGHT',
    image: '/asset/category/cockfight_pc.png',
    url: '/cock-fight',
  },
  {
    id: 'fishing',
    name: 'FISHING',
    image: '/asset/category/fishing_pc.png',
    url: '/fishing',
  },
  {
    id: 'quick-game',
    name: 'QUICK GAME',
    image: '/asset/category/gamecepat_pc.png',
    url: '/quick-game',
  },
  
];

const categoriesMobile = [
  {
    id: 1,
    image: '/asset/category/sexycasino.png',
  },
  {
    id: 2,
    image: '/asset/category/evolive.png',
  },
  {
    id: 3,
    image: '/asset/category/vegasbets.png',
  },
  {
    id: 4,
    image: '/asset/category/sabasports.png',
  },
  {
    id: 5,
    image: '/asset/category/sabungayam.png',
  },
];

const topJackpotsMobile = [
  {
    id: 1,
    name: 'Royal Katt',
    image: 'https://cdn-du.testingsystem.xyz/asset/category/jackpot_game_1.png',
  },
  {
    id: 2,
    name: 'Starlight Princess',
    image: 'https://cdn-du.testingsystem.xyz/asset/category/jackpot_game_2.png',
  },
  {
    id: 3,
    name: '777 Slots',
    image: 'https://cdn-du.testingsystem.xyz/asset/category/jackpot_game_3.png',
  },
];

const topFishing = [
  {
    id: 1,
    name: 'Royal Fishing',
    image:
      'https://cdn-du.testingsystem.xyz/asset/category/royal_fishing_game.png',
  },
  {
    id: 2,
    name: 'Jackpot Fishing',
    image:
      'https://cdn-du.testingsystem.xyz/asset/category/jackpot_fishing_game.png',
  },
  {
    id: 3,
    name: 'Happy Fishing',
    image:
      'https://cdn-du.testingsystem.xyz/asset/category/happy_fishing_game.png',
  },
  {
    id: 4,
    name: 'Rich Fishing',
    image:
      'https://cdn-du.testingsystem.xyz/asset/category/rich_fishing_game.png',
  },
  {
    id: 5,
    name: 'Happy Fishing',
    image:
      'https://cdn-du.testingsystem.xyz/asset/category/happy_fishing_game.png',
  },
  {
    id: 6,
    name: 'Rich Fishing',
    image:
      'https://cdn-du.testingsystem.xyz/asset/category/rich_fishing_game.png',
  },
];

const casinos = [
  {
    id: 4,
    image: '/asset/live_casino/sexy_gaming_desktop.png',
    imageHover: '/asset/live_casino/sexy_hover.png',
    providerGameId: MENU_GAME_CATEGORY.liveCasinoSexy,
    provider: 'Sexy gaming',
    game_name: 'SEXY GAMING',
  },
  {
    id: 2,
    image: '/asset/live_casino/pragmatic_desktop.png',
    imageHover: '/asset/live_casino/prag_hover.png',
    providerGameId: MENU_GAME_CATEGORY.pragmatic,
    provider: 'Pragmatic',
    game_name: 'PRAGMATIC',
  },
  {
    id: 1,
    image: '/asset/live_casino/evolution_desktop.png',
    imageHover: '/asset/live_casino/evo_hover.png',
    provider: 'Evolution',
    providerGameId: GAME_PROVIDER_ID.live_evolution,
    game_name: 'EVOLUTION',
  },
  
  {
    id: 3,
    image: '/asset/live_casino/sagaming_desktop.png',
    imageHover: '/asset/live_casino/sa_hover.png',
    providerGameId: GAME_PROVIDER_ID.sagaming,
    provider: 'SA gaming',
    game_name: 'SA GAMING',
  },
  {
    id: 5,  
    image: '/asset/live_casino/ion_desktop.png',
    imageHover: '/asset/live_casino/ion_hover.png',
    providerGameId: GAME_PROVIDER_ID.ion,
    provider: 'Ion Club',
    game_name: 'ION CLUB',
  },
  
];

export default function HomePage() {
  return (
    <>
      <HomeDesktop categories={categories} casinos={casinos} />
      <HomeMobile categoriesMobile={categoriesMobile} />
    </>
  );
}
