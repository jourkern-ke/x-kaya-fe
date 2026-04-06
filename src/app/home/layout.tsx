"use client";

import HomeLayoutMobile from "../components/layout/HomeLayoutMobile";

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <HomeLayoutMobile>{children}</HomeLayoutMobile>
  );
}


