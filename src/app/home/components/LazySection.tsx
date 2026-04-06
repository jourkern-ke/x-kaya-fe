"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/app/utils/utils";

interface LazySectionProps {
  children: React.ReactNode;
  className?: string;
  minHeight?: number | string;
  rootMargin?: string;
  threshold?: number;
}

export default function LazySection({
  children,
  className,
  minHeight = 200,
  rootMargin = "200px 0px",
  threshold = 0.01,
}: LazySectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current || isVisible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { root: null, rootMargin, threshold }
    );

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
    };
  }, [isVisible, rootMargin, threshold]);

  return (
    <div
      ref={containerRef}
      className={cn(className)}
      style={isVisible ? undefined : { minHeight }}
    >
      {isVisible ? children : null}
    </div>
  );
}
