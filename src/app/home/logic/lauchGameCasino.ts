'use client';

import useLaunchGame from '@/app/live-casino/logic/useLaunchGame';

function useLaunchGameCasino() {
  const { launchMenuGame } = useLaunchGame();
  const liveCasinoGames = [
    {
      gameId: '94cd1a07-02f1-4666-8a27-0e68eaaa48f8',
      gameTableId: 'C01',
    },
    {
      gameId: '94cd1a07-02f1-4666-8a27-0e68eaaa48f8',
      gameTableId: 'C02',
    },
    {
      gameId: '94cd1a07-02f1-4666-8a27-0e68eaaa48f8',
      gameTableId: 'C03',
    },
    {
      gameId: '94cd1a07-02f1-4666-8a27-0e68eaaa48f8',
      gameTableId: 'C04',
    },
  ];

  const launchGameCasino = async (game: any) => {
    launchMenuGame(game);
  };

  return {
    liveCasinoGames,
    launchGameCasino,
  };
}

export default useLaunchGameCasino;
