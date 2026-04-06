'use client';

import React from 'react';
import { cn } from '@/app/utils/utils';

interface TextGradientProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'gradient' | 'solid-blue';
}

const TextGradient: React.FC<TextGradientProps> = ({
  children,
  className,
  onClick = () => {},
  variant = 'gradient',
}) => {
  const isSolidBlue = variant === 'solid-blue';

  return (
    <span
      onClick={onClick}
      className={cn(
        isSolidBlue
          ? 'text-[#0095E6]'
          : 'bg-gradient-to-r from-[#006094] to-[#0095E6] bg-clip-text text-transparent',
        className
      )}
      style={
        isSolidBlue
          ? undefined
          : {
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }
      }>
      {children}
    </span>
  );
};

export default TextGradient;
