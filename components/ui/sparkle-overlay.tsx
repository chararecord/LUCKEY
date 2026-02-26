"use client";

import { useState, useCallback, useRef } from "react";

const COLORS = ["#70e2ff", "#ff6b81", "#ffd93d", "#ffffff", "#6c5ce7"];

interface Sparkle {
  id: number;
  x: number;
  y: number;
  color: string;
}

export function SparkleOverlay({ children }: { children: React.ReactNode }) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const idRef = useRef(0);
  const lastRef = useRef(0);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement;
      if (target.closest("a") || target.closest("button") || target.closest("svg"))
        return;
      if (Date.now() - lastRef.current < 400) return;
      lastRef.current = Date.now();

      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;

      const newSparkles: Sparkle[] = Array.from({ length: 12 }, () => ({
        id: idRef.current++,
        x: clientX + (Math.random() - 0.5) * 24,
        y: clientY + (Math.random() - 0.5) * 24,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
      setSparkles((prev) => [...prev, ...newSparkles]);

      setTimeout(() => {
        setSparkles((prev) =>
          prev.filter((s) => !newSparkles.some((n) => n.id === s.id))
        );
      }, 700);
    },
    []
  );

  return (
    <>
      <div
        className="contents"
        onClick={handleClick}
        onTouchStart={handleClick}
        style={{ touchAction: "manipulation" }}
      >
        {children}
      </div>
      {/* fixed overlay for sparkles - pointer-events none */}
      <div
        className="fixed inset-0 pointer-events-none z-50"
        aria-hidden
      >
        <style>{`
          @keyframes sparkle-tiny {
            0% { opacity: 1; transform: scale(0); }
            50% { opacity: 1; transform: scale(1); }
            100% { opacity: 0; transform: scale(1.1); }
          }
          .sparkle-tiny {
            animation: sparkle-tiny 0.7s ease-out forwards;
            transform-origin: center;
          }
        `}</style>
        {sparkles.map((s) => (
          <div
            key={s.id}
            className="sparkle-tiny absolute w-1 h-1 rounded-full -translate-x-1/2 -translate-y-1/2"
            style={{
              left: s.x,
              top: s.y,
              backgroundColor: s.color,
              boxShadow: `0 0 4px ${s.color}`,
            }}
          />
        ))}
      </div>
    </>
  );
}
