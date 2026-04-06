import React from 'react';
import { cn } from '../utils/utils';

interface TextGradientCenterProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
}

export default function TextGradientCenter({ 
  children, 
  className,
  as: Component = 'span'
}: TextGradientCenterProps) {
  return (
    <Component
      className={cn(
        'bg-clip-text text-transparent',
        className
      )}
      style={{
        background: `
          linear-gradient(to bottom right, #FFFABE 0%, #ECD06F 50%) bottom right / 50% 50% no-repeat,
          linear-gradient(to bottom left, #FFFABE 0%, #ECD06F 50%) bottom left / 50% 50% no-repeat,
          linear-gradient(to top left, #FFFABE 0%, #ECD06F 50%) top left / 50% 50% no-repeat,
          linear-gradient(to top right, #FFFABE 0%, #ECD06F 50%) top right / 50% 50% no-repeat
        `,
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}
    >
      {children}
    </Component>
  );
}