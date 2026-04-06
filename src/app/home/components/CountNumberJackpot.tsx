'use client'
import { useEffect, useRef } from 'react';
import { CountUp } from 'countup.js';

interface SimpleCountUpProps {
  endValue: number;
  startValue?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export default function SimpleCountUp({ 
  endValue, 
  startValue = 0, 
  duration = 2,
  prefix = '',
  suffix = '',
  className = ''
}: SimpleCountUpProps) {
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (countRef.current) {
      const countUp = new CountUp(countRef.current, endValue, {
        startVal: startValue,
        duration: duration,
        separator: ',',
        prefix: prefix,
        suffix: suffix,
        useEasing: true,
        useGrouping: true,
      });

      if (!countUp.error) {
        countUp.start();
      }
    }
  }, [endValue, startValue, duration, prefix, suffix]);

  return <span 
      ref={countRef} 
      className={`font-extrabold font-orbitron text-3xl text-[#ECD06F] ${className}`}
    >
      {prefix}{endValue}{suffix}
    </span>
}