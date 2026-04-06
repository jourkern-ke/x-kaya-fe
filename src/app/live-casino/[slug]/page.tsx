"use client";
import React from "react";
import LiveCasinoDetailDesktop from "./components/LiveCasinoDetailDesktop";
import LiveCasinoDetailMobile from "./components/LiveCasinoDetailMobile";

export default function LiveCasinoPage() {
  return (
    <>
      <LiveCasinoDetailDesktop />
      <LiveCasinoDetailMobile />
    </>
  );
}
