'use client';

import React, { useMemo, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { cn } from '@/app/utils/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  validate?: (value: string) => string | undefined;
  variant?: 'primary' | 'border';
  showIconClose?: boolean;
  numericOnly?: boolean;
  formatNumber?: boolean;
  showIconShowPassword?: boolean;
}

export const formatNumberWithCommas = (num: string): string => {
  if (!num) return '';
  const cleanNum = num.replace(/,/g, '');
  return cleanNum.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

const Input: React.FC<InputProps> = ({
  label,
  icon,
  validate,
  variant = 'primary',
  className,
  showIconClose = true,
  type,
  numericOnly = false,
  formatNumber = false,
  showIconShowPassword = true,
  ...props
}) => {
  const [value, setValue] = useState(props.value?.toString() || '');
  const [touched, setTouched] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordType = type === 'password';
  const inputType = isPasswordType
    ? showPassword
      ? 'text'
      : 'password'
    : type;

  const error = useMemo(() => {
    return validate && touched ? validate(value) : undefined;
  }, [validate, touched, value]);

  const getBorderClasses = () => {
    if (error) {
      return 'border-red-500 focus-within:border-red-500';
    }

    switch (variant) {
      case 'border':
        return 'border-[#EBEBEB] focus-within:border-[#0095E6]';
      case 'primary':
      default:
        return 'border-[#EBEBEB] focus-within:border-[#0095E6]';
    }
  };

  const parseFormattedNumber = (formattedNum: string): string => {
    return formattedNum.replace(/,/g, '');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (numericOnly) {
      if (
        [
          'Backspace',
          'Delete',
          'Tab',
          'Escape',
          'Enter',
          'ArrowLeft',
          'ArrowRight',
          'ArrowUp',
          'ArrowDown',
        ].includes(e.key)
      ) {
        return;
      }

      if (!/^[0-9]$/.test(e.key)) {
        e.preventDefault();
      }
    }
    props.onKeyDown?.(e);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value;

    if (numericOnly) {
      if (formatNumber) {
        newValue = newValue.replace(/[^0-9,]/g, '');
        newValue = newValue.replace(/,+/g, ',');
      } else {
        newValue = newValue.replace(/[^0-9]/g, '');
      }
    }

    setValue(newValue);

    const unformattedValue = formatNumber
      ? parseFormattedNumber(newValue)
      : newValue;
    props.onChange?.({
      ...e,
      target: { ...e.target, value: unformattedValue },
    });
  };

  const displayValue = useMemo(() => {
    if (formatNumber && numericOnly && props.value) {
      return formatNumberWithCommas(props.value.toString());
    }
    return props.value;
  }, [props.value, formatNumber, numericOnly]);

  return (
    <div className="w-full">
      {label && (
        <label className="block mb-1 text-gray-400 text-sm ">{label}</label>
      )}
      <div
        className={cn(
          'flex items-center gap-2 px-3 py-2 rounded-lg border bg-[#fff] overflow-hidden',
          getBorderClasses(),
          className
        )}>
        {icon && <span className="flex-shrink-0">{icon}</span>}
        <input
          {...props}
          type={inputType}
          value={displayValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={(e) => {
            // setTouched(true);
            props.onBlur?.(e);
          }}
          onFocus={(e) => {
            setTouched(true);
            props.onFocus?.(e);
          }}
          className={cn(
            'flex-1 min-w-0 bg-transparent outline-none border-none',
            'text-black text-[16px] font-normal',
            'placeholder:text-neutral-500',
            '[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none',
            props.disabled && 'cursor-not-allowed'
          )}
        />
        {showIconShowPassword && isPasswordType && (
          <button
            type="button"
            className="flex-shrink-0 text-black hover:text-gray-300 transition-colors cursor-pointer"
            onClick={() => setShowPassword((prev) => !prev)}
            tabIndex={-1}>
            {showPassword ? (
              <FaEye className="w-4 h-4" />
            ) : (
              <FaEyeSlash className="w-4 h-4" />
            )}
          </button>
        )}
      </div>
      {error && <div className="text-red-500 text-xs mt-1">{error}</div>}
    </div>
  );
};

export default Input;
