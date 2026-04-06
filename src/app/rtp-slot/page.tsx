'use client';

import React, { useState } from 'react';
import RTPSlotsDesktop from './components/RTPSlotsDesktop';
import RTPSlotsMobile from './components/RTPSlotsMobile';

const games = [
  {
    id: 1,
    image: 'https://cdn-du.testingsystem.xyz/asset/fishing/fishing_item_1.png',
    name: 'Golden Empire',
  },
  {
    id: 2,
    image: 'https://cdn-du.testingsystem.xyz/asset/fishing/fishing_item_2.png',
    name: 'Starlight Princess',
  },
  {
    id: 3,
    image: 'https://cdn-du.testingsystem.xyz/asset/fishing/fishing_item_3.png',
    name: 'Golden Empire',
  },
  {
    id: 4,
    image: 'https://cdn-du.testingsystem.xyz/asset/fishing/fishing_item_4.png',
    name: 'Golden Empire',
  },
  {
    id: 5,
    image: 'https://cdn-du.testingsystem.xyz/asset/fishing/fishing_item_5.png',
    name: 'Golden Empire',
  },
  {
    id: 6,
    image: 'https://cdn-du.testingsystem.xyz/asset/fishing/fishing_item_6.png',
    name: 'Fantastic Beast',
  },
];

export default function RTPSlotPage() {
  const [randomizedGames, setRandomizedGames] = useState([
    ...games,
    ...games,
    ...games,
    ...games,
    ...games,
  ]);
  const randomizeGames = () => {
    const allGames = [...games, ...games, ...games, ...games, ...games];
    const shuffled = [...allGames].sort(() => Math.random() - 0.5);
    setRandomizedGames(shuffled);
  };

  const handleTabClick = () => {
    randomizeGames();
  };

  return (
    <>
      <div className="hidden md:block">
        <RTPSlotsDesktop games={randomizedGames} handleTabClick={handleTabClick} />
      </div>
      <div className="md:hidden">
        <RTPSlotsMobile games={randomizedGames} handleTabClick={handleTabClick} />
      </div>
    </>
  );
}

