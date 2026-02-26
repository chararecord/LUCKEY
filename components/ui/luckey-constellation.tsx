"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const LONG_PRESS_MS = 500;

const LABELS = ["木", "火", "土", "金", "水"];
const COLORS = ["#70e2ff", "#ff6b81", "#ffd93d", "#ffffff", "#6c5ce7"];
const ANGLE_STEP = (Math.PI * 2) / 5;
const START_ANGLE = -Math.PI / 2;

function polarToXY(cx: number, cy: number, r: number, angle: number) {
  return {
    x: cx + Math.cos(angle + START_ANGLE) * r,
    y: cy + Math.sin(angle + START_ANGLE) * r,
  };
}

function VertexCircle({
  index,
  point,
  color,
  adjustVertex,
}: {
  index: number;
  point: { x: number; y: number };
  color: string;
  adjustVertex: (i: number, delta: number) => void;
}) {
  const longPressRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleTouchStart = useCallback(() => {
    longPressRef.current = setTimeout(() => {
      adjustVertex(index, -15);
      longPressRef.current = null;
    }, LONG_PRESS_MS);
  }, [index, adjustVertex]);

  const handleTouchEnd = useCallback(() => {
    if (longPressRef.current) {
      clearTimeout(longPressRef.current);
      longPressRef.current = null;
      adjustVertex(index, 15);
    }
  }, [index, adjustVertex]);

  return (
    <g
      className="cursor-pointer"
      onClick={(e) => {
        e.stopPropagation();
        adjustVertex(index, 15);
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        adjustVertex(index, -15);
      }}
      onTouchStart={(e) => {
        e.stopPropagation();
        handleTouchStart();
      }}
      onTouchEnd={(e) => {
        e.stopPropagation();
        handleTouchEnd();
      }}
      onTouchCancel={() => {
        if (longPressRef.current) {
          clearTimeout(longPressRef.current);
          longPressRef.current = null;
        }
      }}
    >
      <circle cx={point.x} cy={point.y} r="20" fill="transparent" />
      <circle
        cx={point.x}
        cy={point.y}
        r="4"
        fill={color}
        style={{
          filter: `drop-shadow(0 0 20px ${color})`,
          pointerEvents: "none",
        }}
      />
      {/* 동심원 */}
      <circle
        cx={point.x}
        cy={point.y}
        r="2.5"
        fill="none"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.6"
        style={{ pointerEvents: "none" }}
      />
      <circle
        cx={point.x}
        cy={point.y}
        r="1"
        fill={color}
        opacity="0.9"
        style={{ pointerEvents: "none" }}
      />
    </g>
  );
}

interface LuckeyConstellationProps {
  stats?: number[];
}

export function LuckeyConstellation({
  stats = [65, 35, 85, 45, 55],
}: LuckeyConstellationProps) {
  const [displayStats, setDisplayStats] = useState([...stats]);
  const targetRef = useRef([...stats]);
  const frameRef = useRef(0);

  const randomize = useCallback(() => {
    targetRef.current = targetRef.current.map(() => Math.random() * 50 + 40);
  }, []);

  const adjustVertex = useCallback((index: number, delta: number) => {
    targetRef.current = targetRef.current.map((val, i) =>
      i === index ? Math.max(20, Math.min(98, val + delta)) : val
    );
  }, []);

  useEffect(() => {
    targetRef.current = [...stats];
  }, [stats]);

  // 계속 변화: 1.5초마다 타겟 드리프트 (더 큰 변화)
  useEffect(() => {
    const interval = setInterval(() => {
      targetRef.current = targetRef.current.map((val) => {
        const drift = (Math.random() - 0.5) * 50;
        return Math.max(30, Math.min(98, val + drift));
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let rafId: number;
    const animate = () => {
      frameRef.current += 0.03;
      setDisplayStats((prev) =>
        prev.map((val, i) => {
          const target = targetRef.current[i] ?? val;
          return val + (target - val) * 0.1;
        })
      );
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const size = 280;
  const padding = 50;
  const cx = size / 2 + padding;
  const cy = size / 2 + padding;
  const radius = size * 0.4;
  const viewSize = size + padding * 2;
  const frame = frameRef.current;

  const dataPoints = displayStats.map((val, i) => {
    const r = (radius * val) / 100;
    const float = Math.sin(frame + i * 0.7) * 12;
    const breathe = Math.sin(frame * 0.5) * 5;
    return polarToXY(cx, cy, r + float + breathe, i * ANGLE_STEP);
  });

  const labelPoints = LABELS.map((_, i) =>
    polarToXY(cx, cy, radius + 35, i * ANGLE_STEP)
  );

  const polygonPoints = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div
      className="cursor-pointer w-[500px] h-[500px] aspect-square shrink-0"
      role="button"
      tabIndex={0}
      style={{
        filter: "drop-shadow(0 0 30px rgba(108, 92, 231, 0.3))",
      }}
    >
      <svg
        viewBox={`0 0 ${viewSize} ${viewSize}`}
        className="w-full h-full touch-none block select-none"
        preserveAspectRatio="xMidYMid meet"
        onClick={randomize}
        onTouchStart={randomize}
      >
        {/* Star Aura */}
        <circle
          cx={cx}
          cy={cy}
          r={radius + 10}
          fill="none"
          stroke="rgba(255,255,255,0.03)"
          strokeWidth="1"
          style={{
            filter: "drop-shadow(0 0 40px rgba(108, 92, 231, 0.2))",
          }}
        />

        {/* Connection Lines (Web) */}
        <polygon
          points={polygonPoints}
          fill="url(#constellationGrad)"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="1.5"
          style={{
            opacity: 0.85 + 0.15 * Math.sin(frame * 0.4),
          }}
        />
        <defs>
          <radialGradient
            id="constellationGrad"
            cx={cx}
            cy={cy}
            r={radius}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="rgba(108, 92, 231, 0.05)" />
            <stop offset="100%" stopColor="rgba(108, 92, 231, 0.2)" />
          </radialGradient>
        </defs>

        {/* Celestial Bodies (Stars) - 클릭: 증가, 우클릭/길게누르기: 감소 */}
        {dataPoints.map((point, i) => (
          <VertexCircle
            key={i}
            index={i}
            point={point}
            color={COLORS[i]}
            adjustVertex={adjustVertex}
          />
        ))}

        {/* Labels - hover: 밝기만 (scale은 SVG에서 위치 튐) */}
        <style>{`
          .constellation-label {
            transition: filter 0.2s ease;
          }
          .constellation-label:hover {
            filter: brightness(1.3);
          }
        `}</style>
        {labelPoints.map((point, i) => (
          <g
            key={i}
            className="constellation-label cursor-default pointer-events-auto"
            transform={`translate(${point.x}, ${point.y})`}
          >
            <text
              x={0}
              y={0}
              textAnchor="middle"
              dominantBaseline="middle"
              className="font-semibold text-[16px]"
              fill={COLORS[i]}
              stroke="rgba(0,0,0,0.4)"
              strokeWidth="0.5"
              style={{ opacity: 1, paintOrder: "stroke fill" }}
            >
              {LABELS[i]}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
