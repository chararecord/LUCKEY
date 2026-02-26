"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Share2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LuckeyHeader } from "@/components/ui/luckey-header";
import type { SajuResult, IljuCharacter } from "@/lib/saju-engine";
import { HEAVENLY_STEMS_HANJA, EARTHLY_BRANCHES_HANJA, HEAVENLY_STEMS_OHANG, EARTHLY_BRANCHES_OHANG } from "@/lib/saju-engine";

interface StoredResult {
  id: string;
  saju: SajuResult;
  character: IljuCharacter;
  input: Record<string, unknown>;
  createdAt: string;
}

interface LuckeyResultCardProps {
  resultId: string;
}

export function LuckeyResultCard({ resultId }: LuckeyResultCardProps) {
  const [result, setResult] = useState<StoredResult | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = sessionStorage.getItem(`luckey_result_${resultId}`);
    if (stored) {
      try {
        setResult(JSON.parse(stored));
      } catch {
        setResult(null);
      }
    } else {
      setResult(null);
    }
  }, [resultId]);

  if (result === null) {
    return (
      <main className="relative min-h-screen">
        <div className="fluid-bg">
          <div className="blob" style={{ background: "var(--water)", top: "10%", left: "10%" }} />
          <div className="blob" style={{ background: "var(--fire)", top: "60%", left: "60%", animationDelay: "-5s" }} />
        </div>
        <div className="relative z-10 min-h-screen flex flex-col justify-between p-6 md:p-10">
          <LuckeyHeader />
          <div className="flex-grow flex flex-col justify-end">
            <div className="glass-card mb-4 md:mb-6 max-w-lg mx-auto w-full">
              <div className="text-center py-16">
                <p className="text-metal/70 mb-6">결과를 찾을 수 없어요. 다시 분석해볼까요?</p>
                <Button asChild variant="primary">
                  <Link href="/analyze">Reveal My Path</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const { saju, character } = result;

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="relative min-h-screen"
    >
      <div className="fluid-bg">
        <div className="blob" style={{ background: "var(--water)", top: "10%", left: "10%" }} />
        <div className="blob" style={{ background: "var(--fire)", top: "60%", left: "60%", animationDelay: "-5s" }} />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col justify-between p-6 md:p-10">
        <LuckeyHeader />

        <div className="flex-grow flex flex-col justify-end">
          <div className="glass-card mb-4 md:mb-6 max-w-lg mx-auto w-full">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-1 rounded-full bg-metal animate-ping" />
              <span className="label-glow text-metal">ANALYSIS COMPLETE</span>
            </div>

            <h2 className="text-2xl font-light leading-snug mb-2">
              {character.emoji} {character.title}
            </h2>
            <p className="text-sm text-metal/60 mb-6">당신의 일주 캐릭터</p>

            {/* 사주팔자: 시주 > 일주 > 월주 > 년주, 천간 위 / 지지 아래 (운독) */}
            <div className="flex justify-center gap-4 sm:gap-6 mb-6">
              {[
                saju.hourPillar,
                saju.dayPillar,
                saju.monthPillar,
                saju.yearPillar,
              ].map((pillar, i) => (
                <div key={i} className="flex flex-col items-center">
                  <ruby
                    className="text-xl font-semibold"
                    style={{ color: `var(--${HEAVENLY_STEMS_OHANG[pillar.heavenlyStem]})` }}
                  >
                    {HEAVENLY_STEMS_HANJA[pillar.heavenlyStem]}
                    <rt className="text-[10px] font-normal opacity-80">{pillar.heavenlyStem}</rt>
                  </ruby>
                  <ruby
                    className="text-xl font-semibold mt-0.5"
                    style={{ color: `var(--${EARTHLY_BRANCHES_OHANG[pillar.earthlyBranch]})` }}
                  >
                    {EARTHLY_BRANCHES_HANJA[pillar.earthlyBranch]}
                    <rt className="text-[10px] font-normal opacity-80">{pillar.earthlyBranch}</rt>
                  </ruby>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <p className="text-xs font-medium text-metal/50 mb-1">일주 (日柱)</p>
              <p
                className="text-xl font-extrabold"
                style={{ color: `var(--${HEAVENLY_STEMS_OHANG[saju.dayPillar.heavenlyStem]})` }}
              >
                <ruby>
                  {HEAVENLY_STEMS_HANJA[saju.dayPillar.heavenlyStem]}
                  <rt className="text-[10px] font-normal opacity-80">{saju.dayPillar.heavenlyStem}</rt>
                </ruby>
                <ruby>
                  {EARTHLY_BRANCHES_HANJA[saju.dayPillar.earthlyBranch]}
                  <rt className="text-[10px] font-normal opacity-80">{saju.dayPillar.earthlyBranch}</rt>
                </ruby>
              </p>
            </div>

            <p className="text-[15px] leading-relaxed text-metal/70 mb-8">
              {character.description}
            </p>

            {/* 사주 오행 비율대로 색상 바 (木火土金水) */}
            {(() => {
              const counts = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
              for (const pillar of [saju.hourPillar, saju.dayPillar, saju.monthPillar, saju.yearPillar]) {
                counts[HEAVENLY_STEMS_OHANG[pillar.heavenlyStem]]++;
                counts[EARTHLY_BRANCHES_OHANG[pillar.earthlyBranch]]++;
              }
              const elements = (["wood", "fire", "earth", "metal", "water"] as const)
                .filter((ohang) => counts[ohang] > 0)
                .map((ohang) => ({ ohang, count: counts[ohang] }));
              return (
                <div className="flex gap-0.5 mb-8 h-[2px] rounded-full overflow-hidden">
                  {elements.map(({ ohang, count }) => (
                    <div
                      key={ohang}
                      className="h-full rounded-full opacity-60 transition-all"
                      style={{
                        flex: `${count} 1 0`,
                        minWidth: "4px",
                        background: `var(--${ohang})`,
                      }}
                    />
                  ))}
                </div>
              );
            })()}

            <div className="flex flex-wrap gap-2 mb-6">
              {character.traits.map((trait, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full bg-white/5 text-metal/80 text-xs"
                >
                  {trait}
                </span>
              ))}
            </div>

            {character.compatibility.length > 0 && (
              <div className="mb-8">
                <p className="text-xs font-medium text-metal/50 mb-2">궁합 좋은 일주</p>
                <div className="flex flex-wrap gap-2">
                  {character.compatibility.map((label, i) => {
                    const stem = label[0];
                    const branch = label.slice(1);
                    const stemHanja = stem in HEAVENLY_STEMS_HANJA ? HEAVENLY_STEMS_HANJA[stem as keyof typeof HEAVENLY_STEMS_HANJA] : "";
                    const branchHanja = branch in EARTHLY_BRANCHES_HANJA ? EARTHLY_BRANCHES_HANJA[branch as keyof typeof EARTHLY_BRANCHES_HANJA] : "";
                    const hanja = stemHanja + branchHanja || label;
                    const ohang = stem in HEAVENLY_STEMS_OHANG ? HEAVENLY_STEMS_OHANG[stem as keyof typeof HEAVENLY_STEMS_OHANG] : "wood";
                    return (
                      <span
                        key={i}
                        className="inline-flex items-baseline gap-1 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium"
                        style={{ color: `var(--${ohang})` }}
                      >
                        <span className="inline-flex flex-col items-center">
                          <ruby>
                            {stemHanja}
                            <rt className="text-[9px] font-normal opacity-80">{stem}</rt>
                          </ruby>
                        </span>
                        <span className="inline-flex flex-col items-center">
                          <ruby>
                            {branchHanja}
                            <rt className="text-[9px] font-normal opacity-80">{branch}</rt>
                          </ruby>
                        </span>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="outline"
                className="flex-1 gap-2"
                onClick={() => {
                  if (typeof window !== "undefined" && navigator.share) {
                    navigator.share({
                      title: "Luckey | 내 일주 캐릭터",
                      text: `${character.emoji} ${character.title} - ${character.description}`,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    alert("링크가 복사되었어요!");
                  }
                }}
              >
                <Share2 className="h-4 w-4" />
                공유하기
              </Button>
              <Button asChild variant="primary" className="flex-1 gap-2">
                <Link href="/analyze">
                  <RotateCcw className="h-4 w-4" />
                  Reveal Another Path
                </Link>
              </Button>
            </div>

            <p className="text-center text-[10px] text-metal/40 mt-6">
              📸 스크린샷해서 인스타에 공유해보세요!
            </p>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
