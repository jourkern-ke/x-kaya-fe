"use client";

import React from "react";
import CockFightDesktop from "./components/CockFightDesktop";
import CockFightMobile from "./components/CockFightMobile";
import { menus } from "../utils/menu";

export default function CockFightPage() {
  const data=menus[3].data||[]
  return (
    <>
      <CockFightDesktop data={data} />
      <CockFightMobile data={data} />
    </>
  );
}


