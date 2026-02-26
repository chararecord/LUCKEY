"use client";

import Link from "next/link";
import { LuckeyHeader } from "@/components/ui/luckey-header";
import { LuckeyConstellation } from "@/components/ui/luckey-constellation";
import { Button } from "@/components/ui/button";
import { SparkleOverlay } from "@/components/ui/sparkle-overlay";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen">
      {/* Fluid Background */}
      <div className="fluid-bg">
        <div
          className="blob"
          style={{ background: "var(--water)", top: "10%", left: "10%" }}
        />
        <div
          className="blob"
          style={{
            background: "var(--fire)",
            top: "60%",
            left: "60%",
            animationDelay: "-5s",
          }}
        />
      </div>

      {/* Content Overlay - 빈공간 클릭 시 반짝임 */}
      <SparkleOverlay>
      <div className="relative z-10 min-h-screen flex flex-col justify-between p-6 md:p-10">
        <LuckeyHeader />

        {/* Visualization */}
        <div className="flex-grow flex items-center justify-center py-12">
          <LuckeyConstellation />
        </div>

        {/* Footer Card */}
        <div className="glass-card mb-4 md:mb-6 max-w-md mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full bg-earth animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.25em] text-earth/90 uppercase">
              Reading Your Soul Data
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-light leading-relaxed mb-6 text-white/95">
            당신의 오늘은{" "}
            <span className="font-extrabold" style={{ color: "var(--earth)" }}>
              황금빛 평온
            </span>
            이 머뭅니다.
          </h2>

          {/* 木火土金水 - 한자 오행과 동일 색상 */}
          <div className="flex gap-1.5 mb-6">
            {[
              { c: "wood", label: "木" },
              { c: "fire", label: "火" },
              { c: "earth", label: "土" },
              { c: "metal", label: "金" },
              { c: "water", label: "水" },
            ].map(({ c }) => (
              <div
                key={c}
                className="flex-1 h-[3px] rounded-full"
                style={{ background: `var(--${c})`, opacity: 0.85 }}
              />
            ))}
          </div>

          <Button asChild className="btn-luxe">
            <Link href="/analyze">Reveal My Path</Link>
          </Button>
        </div>
      </div>
      </SparkleOverlay>
    </main>
  );
}
