import React from "react";
import { cn } from "@/lib/utils";

interface ProviderBarProps {
  providers: { id: number; image: string }[];
  isSlow?: boolean;
}

export default function ProviderBar({ providers, isSlow = false }: ProviderBarProps) {
  return (
    <div className="w-full bg-gradient-to-r from-[#fff] via-[#B8E4F4] to-[#fff] flex flex-col items-center justify-center">
      <div className="w-full h-[1px] bg-gradient-to-r from-[#fff] via-[#B8E4F4] to-[#fff]" />
      <div className="flex container">
      <div className={cn("flex flex-shrink-0  mx-auto py-4", isSlow ? "animate-marquee2" : "animate-marquee")}>
        {[...providers, ...providers].map((provider,index) => (
          <img
            key={provider.id+"-"+index}
            src={provider.image}
            alt={provider.id.toString()}
            className="h-[31px] w-auto object-contain mr-10"
          />
        ))}
      </div>
      <div className={cn("flex flex-shrink-0  mx-auto py-4", isSlow ? "animate-marquee2" : "animate-marquee")}>
        {[...providers, ...providers].map((provider,index) => (
          <img
            key={provider.id+"-"+index}
            src={provider.image}
            alt={provider.id.toString()}
            className="h-[31px] w-auto object-contain mr-10"
          />
        ))}
      </div>
      </div>
      <div className="w-full h-[1px] bg-gradient-to-r from-[#B8E4F400] via-[#B8E4F4] to-[#B8E4F400]" />
    </div>
  );
}
