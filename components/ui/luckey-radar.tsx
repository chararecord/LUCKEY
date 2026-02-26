"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useTheme } from "@/components/providers/theme-provider";

const LABELS = ["木", "火", "土", "金", "水"];
const COLORS_DARK = ["#00FFD1", "#FF3131", "#FFD700", "#FFFFFF", "#1F51FF"];
const COLORS_LIGHT = ["#00A388", "#D32F2F", "#FFB800", "#1C1C1E", "#0038FF"];
const ANGLE_STEP = (Math.PI * 2) / 5;
const START_ANGLE = -Math.PI / 2;

function polarToXY(cx: number, cy: number, r: number, angle: number) {
  return {
    x: cx + Math.cos(angle + START_ANGLE) * r,
    y: cy + Math.sin(angle + START_ANGLE) * r,
  };
}

interface LuckeyRadarProps {
  stats?: number[];
}

export function LuckeyRadar({ stats = [75, 45, 95, 60, 55] }: LuckeyRadarProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const colors = isDark ? COLORS_DARK : COLORS_LIGHT;

  const [displayStats, setDisplayStats] = useState([...stats]);
  const targetRef = useRef([...stats]);

  const randomize = useCallback(() => {
    targetRef.current = targetRef.current.map(() => Math.random() * 50 + 45);
  }, []);

  useEffect(() => {
    targetRef.current = [...stats];
  }, [stats]);

  useEffect(() => {
    let rafId: number;
    const animate = () => {
      setDisplayStats((prev) =>
        prev.map((val, i) => {
          const target = targetRef.current[i] ?? val;
          return val + (target - val) * 0.06;
        })
      );
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const cx = 100;
  const cy = 100;
  const r = 70;

  const gridPoints = Array.from({ length: 5 }, (_, j) =>
    Array.from({ length: 6 }, (_, i) => {
      const ringR = (r / 5) * (j + 1);
      return polarToXY(cx, cy, ringR, i * ANGLE_STEP);
    })
  );

  const dataPoints = displayStats.map((val, i) =>
    polarToXY(cx, cy, (r * val) / 100, i * ANGLE_STEP)
  );

  const labelPoints = LABELS.map((_, i) =>
    polarToXY(cx, cy, r + 35, i * ANGLE_STEP)
  );

  const polygonPoints = dataPoints
    .map((p) => `${p.x - 100},${p.y - 100}`)
    .join(" ");

  return (
    <div
      className="w-[200px] h-[200px] cursor-pointer"
      onClick={randomize}
      onTouchStart={randomize}
      role="button"
      tabIndex={0}
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full touch-none"
        preserveAspectRatio="xMidYMid meet"
      >
        <g transform="translate(100, 100)">
          {gridPoints.map((ring, j) => (
            <polygon
              key={j}
              points={ring.map((p) => `${p.x - 100},${p.y - 100}`).join(" ")}
              fill="none"
              stroke={isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.08)"}
              strokeWidth="1"
            />
          ))}

          <polygon
            points={polygonPoints}
            fill={isDark ? "rgba(0,255,209,0.15)" : "rgba(0,163,136,0.1)"}
            stroke={isDark ? "#00FFD1" : "#00A388"}
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {dataPoints.map((point, i) => (
            <g key={i} transform={`translate(${point.x - 100}, ${point.y - 100})`}>
              <circle
                r="6"
                fill={colors[i]}
                style={
                  isDark
                    ? { filter: `drop-shadow(0 0 15px ${colors[i]})` }
                    : undefined
                }
              />
            </g>
          ))}

          {labelPoints.map((point, i) => (
            <text
              key={i}
              x={point.x - 100}
              y={point.y - 100}
              textAnchor="middle"
              dominantBaseline="middle"
              className="font-extrabold text-[18px]"
              fill={isDark ? "rgba(255,255,255,0.9)" : "rgba(0,0,0,0.9)"}
            >
              {LABELS[i]}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
}
