'use client';

import { useEffect, useRef, useState } from 'react';
import axiosClient from '@/app/services/axiosClient';
import {
  MAX_FULL_SPINS,
  MIN_FULL_SPINS,
  SPIN_DURATION_MS,
} from '../shared';
import type { LuckyWheelOutcome } from './useLuckyWheelStatus';

const getRandomBetween = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export type LuckyWheelSpinState = {
  isSpinning: boolean;
  isSpinDisabled: boolean;
  currentRotation: number;
  selectedPrize: string | null;
  arrowPhase: boolean;
  isResultPopupOpen: boolean;
  handleSpin: () => void;
  closeResultPopup: () => void;
};

type UseLuckyWheelSpinOptions = {
  outcomes: LuckyWheelOutcome[];
  canSpin: boolean;
  isEligible: boolean;
  refetchStatus?: () => Promise<unknown> | unknown;
  onSpinFinished?: (winningPrize: string) => void;
};

const pickWeightedOutcome = (outcomes: LuckyWheelOutcome[]) => {
  if (outcomes.length === 0) {
    return { id: 'fallback', label: 'Try Again', amount: 0, weight: 1 };
  }

  const totalWeight = outcomes.reduce(
    (sum, item) => sum + Math.max(0, Number(item.weight) || 0),
    0,
  );

  if (totalWeight <= 0) {
    return outcomes[getRandomBetween(0, outcomes.length - 1)];
  }

  let rand = Math.random() * totalWeight;
  for (const outcome of outcomes) {
    rand -= Math.max(0, Number(outcome.weight) || 0);
    if (rand <= 0) return outcome;
  }

  return outcomes[outcomes.length - 1];
};

type LuckyWheelSpinResponse = {
  success?: boolean;
  message?: string;
  data?: unknown;
};

const getLabelFromSpinResponse = (payload: LuckyWheelSpinResponse) => {
  const data = payload?.data;
  if (!data) return null;
  if (typeof data === 'string') return data;
  if (typeof data !== 'object') return null;

  const row = data as Record<string, unknown>;
  const directLabel = row.label || row.prizeLabel || row.outcomeLabel;
  if (typeof directLabel === 'string' && directLabel.trim().length > 0) {
    return directLabel;
  }

  const prizeObj = row.prize as Record<string, unknown> | undefined;
  if (prizeObj && typeof prizeObj.label === 'string' && prizeObj.label.trim().length > 0) {
    return prizeObj.label;
  }

  const outcomeObj = row.outcome as Record<string, unknown> | undefined;
  if (outcomeObj && typeof outcomeObj.label === 'string' && outcomeObj.label.trim().length > 0) {
    return outcomeObj.label;
  }

  return null;
};

export function useLuckyWheelSpin({
  outcomes,
  canSpin,
  isEligible,
  refetchStatus,
  onSpinFinished,
}: UseLuckyWheelSpinOptions): LuckyWheelSpinState {
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentRotation, setCurrentRotation] = useState(0);
  const [selectedPrize, setSelectedPrize] = useState<string | null>(null);
  const [arrowPhase, setArrowPhase] = useState(false);
  const [isResultPopupOpen, setIsResultPopupOpen] = useState(false);
  const popupTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (popupTimerRef.current) clearTimeout(popupTimerRef.current);
      if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setArrowPhase((prev) => !prev);
    }, 450);
    return () => window.clearInterval(id);
  }, []);

  const fetchSpinResultFromApi = async (): Promise<string> => {
    const fallbackOutcome = pickWeightedOutcome(outcomes);
    const res = await axiosClient.post<LuckyWheelSpinResponse>('/lucky-wheel/spin');
    const payload = res as unknown as LuckyWheelSpinResponse;
    const labelFromApi = getLabelFromSpinResponse(payload);
    return labelFromApi || fallbackOutcome.label;
  };

  const handleSpin = () => {
    if (isSpinning || !canSpin || !isEligible) return;
    setIsSpinning(true);
    setSelectedPrize(null);
    setIsResultPopupOpen(false);

    void (async () => {
      try {
        const prizeFromApi = await fetchSpinResultFromApi();
        void refetchStatus?.();

        const randomFullSpins = getRandomBetween(MIN_FULL_SPINS, MAX_FULL_SPINS);
        const randomStopAngle = getRandomBetween(0, 359);
        const totalRotation = 360 * randomFullSpins + randomStopAngle;

        setCurrentRotation((prev) => prev + totalRotation);

        // Show result popup before the wheel animation fully ends.
        popupTimerRef.current = setTimeout(() => {
          setSelectedPrize(prizeFromApi);
          setIsResultPopupOpen(true);
          onSpinFinished?.(prizeFromApi);
        }, Math.floor(SPIN_DURATION_MS * 0.5));

        finishTimerRef.current = setTimeout(() => {
          setIsSpinning(false);
        }, SPIN_DURATION_MS);
      } catch (error) {
        console.error('Spin result API failed:', error);
        void refetchStatus?.();
        setIsSpinning(false);
      }
    })();
  };

  const closeResultPopup = () => {
    if (popupTimerRef.current) clearTimeout(popupTimerRef.current);
    if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    setIsResultPopupOpen(false);
    setIsSpinning(false);
    setSelectedPrize(null);
    setCurrentRotation(0);
  };

  return {
    isSpinning,
    isSpinDisabled: isSpinning || !canSpin || !isEligible,
    currentRotation,
    selectedPrize,
    arrowPhase,
    isResultPopupOpen,
    handleSpin,
    closeResultPopup,
  };
}
