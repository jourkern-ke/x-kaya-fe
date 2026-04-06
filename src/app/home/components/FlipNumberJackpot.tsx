'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { cn } from '@/app/utils/utils';

type FlipNumberJackpotProps = {
  className?: string;
};

const START_VALUE = 604_604_604_604;
const STEP = 112_376;
const TICK_MS = 3000;

export default function FlipNumberJackpot({ className }: FlipNumberJackpotProps) {
  const [count, setCount] = useState(START_VALUE);
  const [prevCount, setPrevCount] = useState(START_VALUE - STEP);
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        setPrevCount(prev);
        return prev + STEP;
      });
      setAnimationKey((prev) => prev + 1);
    }, TICK_MS);
    return () => clearInterval(interval);
  }, []);

  const groups = useMemo(() => {
    const nextStr = String(count);
    const prevStr = String(prevCount).padStart(nextStr.length, '0');
    const chunks: { prev: string[]; next: string[] }[] = [];
    for (let i = nextStr.length; i > 0; i -= 3) {
      const start = Math.max(0, i - 3);
      chunks.unshift({
        prev: prevStr.slice(start, i).split(''),
        next: nextStr.slice(start, i).split(''),
      });
    }
    return chunks;
  }, [count, prevCount]);

  return (
    <div className={cn('jpot-wrap inline-flex items-end whitespace-nowrap', className)}>
      {groups.map((group, gIdx) => (
        <React.Fragment key={gIdx}>
          <div className="inline-flex items-center justify-center">
            {group.next.map((digit, dIdx) => {
              const prevDigit = group.prev[dIdx] ?? '0';
              const changed = prevDigit !== digit;
              return (
                <DigitSlide
                  key={`${gIdx}-${dIdx}-${animationKey}`}
                  current={digit}
                  previous={prevDigit}
                  changed={changed}
                  animationKey={animationKey}
                />
              );
            })}
          </div>
        </React.Fragment>
      ))}

      <style jsx global>{`
        .jpot-wrap {
          gap: 7.5cqw;
        }

        .jpot-digit {
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 800;
          font-size: 5cqw;
          line-height: 1.2;
          text-align: center;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          display: inline-block;
          width: 0.65em;
        }

        .jpot-digit-shadow {
          color: #B17939;
        }

        .jpot-digit-stroke {
          background: linear-gradient(8.61deg, #EF801F 9.6%, #FDDC13 41.07%, #EF841F 47.45%, #FFEF91 94.24%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          -webkit-text-stroke: 1.5px transparent;
          paint-order: stroke fill;
        }

        .jpot-digit-fill {
          background: linear-gradient(0deg, #F7A300 5.43%, #FFF1A7 51.64%, #FFB016 97.85%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        @keyframes jackpotDigitIn {
          from { transform: translateY(100%); opacity: 0.75; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes jackpotDigitOut {
          from { transform: translateY(0);    opacity: 1; }
          to   { transform: translateY(-100%); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

type DigitSlideProps = {
  current: string;
  previous: string;
  changed: boolean;
  animationKey: number;
};

function GoldDigit({ children }: { children: React.ReactNode }) {
  return (
    <span className="jpot-digit relative">
      <span className="jpot-digit-shadow absolute inset-0" style={{ transform: 'translateY(3px)' }} aria-hidden>{children}</span>
      <span className="jpot-digit-stroke absolute inset-0" aria-hidden>{children}</span>
      <span className="jpot-digit-fill relative">{children}</span>
    </span>
  );
}

function DigitSlide({ current, previous, changed, animationKey }: DigitSlideProps) {
  if (!changed) {
    return <GoldDigit>{current}</GoldDigit>;
  }

  return (
    <span className="jpot-digit relative overflow-hidden" style={{ height: '1.22em' }}>
      <span key={`old-${animationKey}`} className="absolute inset-0" style={{ animation: 'jackpotDigitOut 450ms ease-in forwards' }}>
        <GoldDigit>{previous}</GoldDigit>
      </span>
      <span key={`new-${animationKey}`} className="absolute inset-0" style={{ animation: 'jackpotDigitIn 450ms ease-out forwards' }}>
        <GoldDigit>{current}</GoldDigit>
      </span>
    </span>
  );
}
