"use client";
import React from "react";
import LiveCasinoDesktop from "./components/LiveCasinoDesktop";
import LiveCasinoMobile from "./components/LiveCasinoMobile";
import { menus } from "../utils/menu";

export default function LiveCasinoPage() {
  const liveCasinos = menus[1]?.subMenu || [];

  return (
    <>
      <LiveCasinoDesktop liveCasinos={liveCasinos} />
      <LiveCasinoMobile liveCasinos={liveCasinos} />
    </>
  );
}