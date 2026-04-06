import { useState, useEffect, useRef } from 'react';

/**
 * Formats time in seconds to MM:SSs format
 * @param seconds - Time in seconds
 * @returns Formatted time string like "09:59s"
 */
export const formatCountdown = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  
  const formattedMins = mins.toString().padStart(2, '0');
  const formattedSecs = secs.toString().padStart(2, '0');
  
  return `${formattedMins}:${formattedSecs}s`;
};

/**
 * Calculates remaining time in seconds from current time to end time
 * @param endTime - End datetime as Date object, ISO string, or timestamp
 * @returns Remaining time in seconds
 */
export const getTimeRemaining = (endTime: Date | string | number): number => {
  const end = new Date(endTime).getTime();
  const now = new Date().getTime();
  const difference = end - now;
  
  // Return 0 if end time has passed
  return Math.max(0, Math.floor(difference / 1000));
};

/**
 * A hook that provides a countdown timer based on end datetime
 * @param endTime - End datetime as Date object, ISO string, or timestamp
 * @param onEnd - Callback when countdown reaches zero
 * @returns [formattedTime, isRunning, start, pause, reset]
 */
export const useCountdownTo = (
  endTime: Date | string | number,
  onEnd?: () => void
) => {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(endTime));
  const [isRunning, setIsRunning] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const endTimeRef = useRef(endTime);

  // Update time left when endTime changes
  useEffect(() => {
    endTimeRef.current = endTime;
    setTimeLeft(getTimeRemaining(endTime));
  }, [endTime]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        const remaining = getTimeRemaining(endTimeRef.current);
        setTimeLeft(remaining);
        
        if (remaining <= 0) {
          setIsRunning(false);
          if (onEnd) onEnd();
        }
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft, onEnd]);

  const start = () => {
    if (timeLeft > 0) {
      setIsRunning(true);
    }
  };

  const pause = () => {
    setIsRunning(false);
  };

  const reset = () => {
    setIsRunning(false);
    setTimeLeft(getTimeRemaining(endTimeRef.current));
  };

  const formattedTime = formatCountdown(timeLeft);

  return [formattedTime, isRunning, start, pause, reset] as const;
};

/**
 * A hook that provides a countdown timer
 * @param initialSeconds - Initial time in seconds
 * @param onEnd - Callback when countdown reaches zero
 * @returns [formattedTime, isRunning, start, pause, reset]
 */
export const useCountdown = (
  initialSeconds: number,
  onEnd?: () => void
) => {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            if (onEnd) onEnd();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft, onEnd]);

  const start = () => {
    if (timeLeft > 0) {
      setIsRunning(true);
    }
  };

  const pause = () => {
    setIsRunning(false);
  };

  const reset = () => {
    setIsRunning(false);
    setTimeLeft(initialSeconds);
  };

  const formattedTime = formatCountdown(timeLeft);

  return [formattedTime, isRunning, start, pause, reset] as const;
};

/**
 * Simple countdown function that returns formatted time
 * @param seconds - Time in seconds
 * @returns Formatted time string like "09:59s"
 */
const countdown = (seconds: number): string => {
  return formatCountdown(seconds);
};

export default countdown;