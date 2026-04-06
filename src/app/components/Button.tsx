"use client";

import React, { ButtonHTMLAttributes, useCallback, useState } from "react";
import { cva, VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { AiOutlineLoading } from "react-icons/ai";
import { cn } from "@/app/utils/utils";
import Image from "next/image";

export const buttonVariant = cva(
  [
    "relative",
    "px-6 py-3",
    "rounded-lg",
    "font-medium",
    "transition-all duration-200",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    "inline-flex items-center justify-center font-600",
  ],
  {
    variants: {
      variant: {
        primary: [
          // 'border',
          // 'border-[#EF801F]',
          "text-gray-800",
          "focus:ring-2 focus:ring-primary-100",
        ].join(" "),
        outline: [
          "text-yellow-100",
        ].join(" "),
        "outline-second": [
          "border-none",
          "text-white",
          "focus:ring-0 focus:border-none focus:outline-none",
        ].join(" "),
        "outline-third": [
          "text-[#0095E6]",
          "border border-[#0095E6]",
          "bg-white",
          "focus:ring-0 focus:border-none focus:outline-none",
        ].join(" "),
        "outline-blue": [
          "text-white",
          "focus:ring-0 focus:border-none focus:outline-none",
        ].join(" "),
        transparent: [
          "border-none",
          "text-white",
          "focus:ring-0 focus:border-none focus:outline-none",
        ].join(" "),
        "border-gray": [
          "text-gray-800",
          "hover:bg-[#ECF4FC]",
          "bg-white",
          "hover:border-[#C5DBF7] hover:border-[1px]",
          "focus:ring-2 focus:ring-primary-100",
        ].join(" "),
        gradient: [
          "border-none",
          "text-[#111111] font-semibold",
          "focus:ring-0 focus:border-none focus:outline-none",
          "bg-gradient-to-r from-[#ECD06F] to-[#F7F096]",
        ].join(" "),
        "solid-blue": [
          "border-none",
          "text-white",
          "focus:ring-0 focus:border-none focus:outline-none",
        ].join(" "),
        "solid-gold": [
          "border-none",
          "text-white",
          "focus:ring-0 focus:border-none focus:outline-none",
        ].join(" "),
        "solid-dark-blue": [
          "border-none",
          "text-white",
          "bg-[#006094]",
          "!rounded-[4px]",
          "focus:ring-0 focus:border-none focus:outline-none",
        ].join(" "),
      },
      shape: {
        rect: "",
        square: "aspect-square !p-0",
        circle: "rounded-full",
      },
      size: {
        sm: "px-3 py-1 text-xs rounded-sm",
        md: "px-3 py-auto text-sm rounded-lg font-medium h-[36px]",
        lg: "px-4 py-2.5 text-base rounded-lg font-medium",
        none: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      shape: "rect",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariant> {
  waveLoading?: boolean;
  children: React.ReactNode;
  loading?: boolean;
  asChild?: boolean;
  heightForce?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      waveLoading,
      className,
      variant,
      children,
      loading,
      disabled,
      shape,
      size,
      asChild,
      heightForce,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    const Loading = useCallback(() => {
      return <AiOutlineLoading size={20} className="animate-spin" />;
    }, [waveLoading]);
    const [isHovering, setIsHovering] = useState(false);
    const justifyClass =
      (className || "").split(" ").find((c) => c.startsWith("!justify-")) ||
      "justify-start";

    // Custom style cho primary
    const style = {
      ...(variant === "primary"
        ? {
            boxShadow: disabled
              ? "0px 2.15px 0px 0px #FFFFFF inset, 0px -1px 0px 0px #B17939 inset"
              : isHovering
              ? "0px 0px 15px 0px rgba(255,239,145,0.5) "
              : "",
          }
        : undefined),
      ...(variant === "solid-blue"
        ? {
            backgroundColor: "#00A6FF",
            // boxShadow: isHovering ? "none" : "0 4px 0 0 #007BBD",
          }
        : undefined),
      ...(variant === "solid-gold"
        ? {
            backgroundColor: "#F4B943",
            // boxShadow: "0 4px 0 0 #daa900",
          }
        : undefined),
      ...(variant === "outline-blue"
        ? {
            border: "1px solid #00A6FF",
            backgroundColor: "transparent",
            color: "#00A6FF",
              
          }
        : undefined),
    } as React.CSSProperties;

    const isOutlineSecond = variant === "outline-second";
    const [isOutlineSecondHover, setIsOutlineSecondHover] = useState(false);

    if (variant === "primary") {
      return (
        <Comp
          ref={ref}
          type="button"
          className={cn(
            buttonVariant({ variant, size, shape, className }),
            "relative overflow-hidden group transition-all !h-[39px]",
            heightForce,
            disabled ? "cursor-not-allowed" : "cursor-pointer"
          )}
          disabled={disabled || loading}
          style={style}
          onMouseEnter={() => !disabled && setIsHovering(true)}
          onMouseLeave={() => !disabled && setIsHovering(false)}
          {...props}
        >
          <Image src="https://cdn-du.testingsystem.xyz/asset/images/button.svg" alt="button" fill priority className="object-cover absolute top-0 left-0 right-0 w-full -z-0 opacity-100 group-hover:opacity-0" />
          <Image src="https://cdn-du.testingsystem.xyz/asset/images/button_hover.svg" alt="button" fill priority className="object-cover absolute top-0 left-0 right-0 w-full -z-0 opacity-0 group-hover:opacity-100" />

          <span
            className={cn(
              "relative z-10 flex items-center w-full h-full",
              justifyClass,
              loading&&"text-transparent"
            )}
          >
            {children}
          </span>
          
          {loading && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-transparent bg-opacity-20 rounded-[inherit]">
              <Loading />
            </div>
          )}
        </Comp>
      );
    }

    if (
      variant === "outline" ||
      variant === "outline-second" ||
      variant === "outline-third"
    ) {
      const roundedClass =
        (className || "").split(" ").find((c) => c.startsWith("rounded")) ||
        "rounded-lg";
      const widthClass =
        (className || "").split(" ").find((c) => c.startsWith("!w-")) ||
        "w-fit";
      const heightClass =
        (className || "").split(" ").find((c) => c.startsWith("!h-")) ||
        "h-[38px]";

      function splitHeightClass(className: string = "") {
        const heightClasses: string[] = [];
        const otherClasses: string[] = [];
        className.split(" ").forEach((cls) => {
          if (cls.startsWith("!h-")) {
            heightClasses.push(cls);
          } else {
            otherClasses.push(cls);
          }
          if (cls.startsWith("!w-")) {
            heightClasses.push(cls);
          } else {
            otherClasses.push(cls);
          }
        });
        
        return { heightClasses, otherClasses };
      }

      const outlineTopColor =
        isOutlineSecond && isOutlineSecondHover ? "#FFC088" : "#EF801F21";
      const outlineBg =
        variant === "outline-third"
          ? "#0095E6"
          : variant === "outline"
          ? "linear-gradient(135deg, #EF801F 0%, #FDDC13 25%, #EF841F 50%, #FFEF91 75%, #EF801F 100%)"
          : isOutlineSecond
          ? `linear-gradient(180deg, ${outlineTopColor} 0%, #FDDC13 30%, #EF841F 50%, #FFEF91 100%)`
          : "linear-gradient(180deg, #EF801F00 0%, #FDDC13 30%, #EF841F 50%, #FFEF91 100%)";
      const innerBg =
        variant === "outline"
          ? "bg-[#040404] group-hover:bg-[#2F291A]"
          : variant === "outline-third"
          ? "bg-[#B8E4F4]"
          : "bg-gradient-to-b from-[#3B3B3B]  group-hover:from-[#4d3702] group-hover:to-[#403721] to-[#2F291A]";
      return (
        <div
          className={cn(
            roundedClass,
            widthClass,
            heightClass,
            "group p-[1px] flex items-center justify-center cursor-pointer",
            " group-hover:transform"
          )}
          style={{
            background: outlineBg,
          }}
          onMouseEnter={
            isOutlineSecond ? () => setIsOutlineSecondHover(true) : undefined
          }
          onMouseLeave={
            isOutlineSecond ? () => setIsOutlineSecondHover(false) : undefined
          }
        >
          <Comp
            ref={ref}
            type="button"
            className={cn(
              buttonVariant({ variant, size, shape, className }),
              "text-white font-medium transition-all duration-200 cursor-pointer",
              innerBg,
              roundedClass,
              " group-hover:transform",
              "disabled:opacity-50 disabled:cursor-not-allowed disabled:group-hover:bg-[#EF801F] disabled:group-hover:transform-none",
              splitHeightClass(className).otherClasses.join(" "),
              "!h-full !w-full"
            )}
            disabled={disabled || loading}
            {...props}
          >
            {loading ? <Loading /> : children}
          </Comp>
        </div>
      );
    }

    return (
      <Comp
        ref={ref}
        type="button"
        className={cn(
          buttonVariant({ variant, size, shape, className }),
          "relative overflow-hidden cursor-pointer"
        )}
        disabled={disabled || loading}
        style={style}
        onMouseEnter={() => !disabled && setIsHovering(true)}
        onMouseLeave={() => !disabled && setIsHovering(false)}
        {...props}
      >
        <span
          className={cn(
            "relative z-10 flex items-center w-full h-full",
            justifyClass,
            loading&&"text-transparent"
          )}
        >
          {loading ? <Loading /> : children}
        </span>
      </Comp>
    );
  }
);

export default React.memo(Button);
