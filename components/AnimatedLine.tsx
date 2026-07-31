"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

type AnimatedLineProps = {
  className?: string;
  color?: "navy" | "orange";
  variant?: "loop" | "sweep" | "arc" | "underline";
  delay?: number;
};

const paths = {
  loop: "M20 118C72 18 224 9 302 74C371 132 330 227 230 215C125 202 111 109 193 83C283 54 402 96 470 184",
  sweep: "M12 126C111 36 222 29 312 88C390 140 461 148 548 76",
  arc: "M14 176C89 68 196 18 316 34C413 47 500 112 562 201",
  underline: "M8 31C92 11 198 11 294 28C359 39 410 36 456 20",
} as const;

export function AnimatedLine({ className = "", color = "navy", variant = "sweep", delay = 0 }: AnimatedLineProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      node.dataset.visible = "true";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.dataset.visible = "true";
          observer.disconnect();
        }
      },
      { rootMargin: "-8% 0px", threshold: 0.12 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={`animated-line animated-line--${variant} animated-line--${color} ${className}`.trim()}
      data-visible="false"
      style={{ "--line-delay": `${delay}s` } as CSSProperties}
      aria-hidden="true"
    >
      <svg viewBox={variant === "underline" ? "0 0 464 52" : "0 0 580 240"} preserveAspectRatio="none">
        <path d={paths[variant]} pathLength="1" />
      </svg>
    </span>
  );
}
