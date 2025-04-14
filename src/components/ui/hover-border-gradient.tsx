"use client";

import React, {
  useState,
  useEffect,
  useCallback,
  ButtonHTMLAttributes,
} from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type Direction = "TOP" | "LEFT" | "BOTTOM" | "RIGHT";

interface HoverBorderGradientProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  containerClassName?: string;
  className?: string;
  duration?: number;
  clockwise?: boolean;
}

export function HoverBorderGradient({
  containerClassName,
  className,
  duration = 1,
  clockwise = true,
  children,
  onMouseEnter,
  onMouseLeave,
  ...buttonProps
}: HoverBorderGradientProps) {
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState<Direction>("TOP");

  const rotateDirection = useCallback(
    (current: Direction): Direction => {
      const dirs: Direction[] = ["TOP", "LEFT", "BOTTOM", "RIGHT"];
      const idx = dirs.indexOf(current);
      return dirs[
        clockwise
          ? (idx - 1 + dirs.length) % dirs.length
          : (idx + 1) % dirs.length
      ];
    },
    [clockwise]
  );

  const movingMap: Record<Direction, string> = {
    TOP: "radial-gradient(20.7% 50% at 50% 0%, hsl(270,100%,75%) 0%, rgba(255,255,255,0) 100%)",
    LEFT: "radial-gradient(16.6% 43.1% at 0% 50%, hsl(270,100%,75%) 0%, rgba(255,255,255,0) 100%)",
    BOTTOM:
      "radial-gradient(20.7% 50% at 50% 100%, hsl(270,100%,75%) 0%, rgba(255,255,255,0) 100%)",
    RIGHT:
      "radial-gradient(16.2% 41.2% at 100% 50%, hsl(270,100%,75%) 0%, rgba(255,255,255,0) 100%)",
  };

  const highlight =
    "radial-gradient(75% 181% at 50% 50%, #a855f7 0%, rgba(255,255,255,0) 100%)";

  useEffect(() => {
    if (!hovered) {
      const iv = setInterval(
        () => setDirection((prev) => rotateDirection(prev)),
        duration * 1000
      );
      return () => clearInterval(iv);
    }
  }, [hovered, duration, rotateDirection]);

  return (
    <button
      {...buttonProps}
      onMouseEnter={(e) => {
        setHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        onMouseLeave?.(e);
      }}
      className={cn(
        "relative flex rounded-lg bg-black/20 hover:bg-black/10 transition duration-500 " +
          "dark:bg-white/20 items-center flex-col gap-4 p-px overflow-visible w-fit",
        containerClassName
      )}
    >
      <div
        className={cn(
          "z-10 bg-black px-4 py-2 rounded-[inherit] text-white",
          className
        )}
      >
        {children}
      </div>

      <motion.div
        className="absolute inset-0 overflow-hidden z-0 rounded-[inherit]"
        style={{ filter: "blur(6px)" }}
        initial={{ background: movingMap[direction] }}
        animate={{
          background: hovered
            ? [movingMap[direction], highlight]
            : movingMap[direction],
        }}
        transition={{ ease: "linear", duration }}
      />

      <div className="absolute inset-[2px] rounded-[inherit] bg-black z-1" />
    </button>
  );
}
