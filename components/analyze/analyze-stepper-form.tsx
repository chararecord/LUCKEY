"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { calculateSaju, getIljuCharacter, type UserInput } from "@/lib/saju-engine";

const STEPS = [
  { id: 1, title: "생년월일" },
  { id: 2, title: "출생 시간" },
  { id: 3, title: "성별 & 양력/음력" },
];

const HOURS = Array.from({ length: 24 }, (_, i) => i);
const YEARS = Array.from({ length: 45 }, (_, i) => 2010 - i);
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

function generateResultId(): string {
  return `luckey_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function AnalyzeStepperForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<Partial<UserInput>>({
    birthYear: 1993,
    birthMonth: 3,
    birthDay: 20,
    birthHour: 1,
    birthMinute: 15,
    gender: "female",
    calendarType: "solar",
  });

  const updateForm = (updates: Partial<UserInput>) => {
    setForm((prev) => ({ ...prev, ...updates }));
  };

  const handleSubmit = () => {
    const fullInput: UserInput = {
      birthYear: form.birthYear ?? 2000,
      birthMonth: form.birthMonth ?? 1,
      birthDay: form.birthDay ?? 1,
      birthHour: form.birthHour ?? 12,
      birthMinute: form.birthMinute ?? 0,
      gender: form.gender ?? "female",
      calendarType: form.calendarType ?? "solar",
    };

    const sajuResult = calculateSaju(fullInput);
    const character = getIljuCharacter(sajuResult.dayPillar);

    const resultId = generateResultId();
    const resultData = {
      id: resultId,
      saju: sajuResult,
      character,
      input: fullInput,
      createdAt: new Date().toISOString(),
    };

    if (typeof window !== "undefined") {
      sessionStorage.setItem(`luckey_result_${resultId}`, JSON.stringify(resultData));
    }

    router.push(`/result/${resultId}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center gap-2 mb-6">
        <div className="w-1 h-1 rounded-full bg-metal animate-ping" />
        <span className="label-glow text-metal">INPUT DATA</span>
      </div>

      <h2 className="text-2xl font-light leading-snug mb-2">
        {STEPS[step - 1].title}
      </h2>

      <div className="flex gap-2 mb-8">
        {STEPS.map((s) => (
          <div
            key={s.id}
            className={`h-[2px] flex-1 rounded-full transition-colors ${
              step >= s.id ? "bg-wood opacity-80" : "bg-white/10 opacity-30"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-metal/60">년도</Label>
                <Select
                  value={String(form.birthYear)}
                  onValueChange={(v) => updateForm({ birthYear: Number(v) })}
                >
                  <SelectTrigger className="mt-2 bg-white/5 border-white/10 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0a0a12] border-white/10">
                    {YEARS.map((y) => (
                      <SelectItem key={y} value={String(y)}>{y}년</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-metal/60">월</Label>
                <Select
                  value={String(form.birthMonth)}
                  onValueChange={(v) => updateForm({ birthMonth: Number(v) })}
                >
                  <SelectTrigger className="mt-2 bg-white/5 border-white/10 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0a0a12] border-white/10">
                    {MONTHS.map((m) => (
                      <SelectItem key={m} value={String(m)}>{m}월</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-metal/60">일</Label>
                <Select
                  value={String(form.birthDay)}
                  onValueChange={(v) => updateForm({ birthDay: Number(v) })}
                >
                  <SelectTrigger className="mt-2 bg-white/5 border-white/10 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0a0a12] border-white/10">
                    {DAYS.map((d) => (
                      <SelectItem key={d} value={String(d)}>{d}일</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs font-medium text-metal/60">출생 시간</Label>
                <Select
                  value={String(form.birthHour)}
                  onValueChange={(v) => updateForm({ birthHour: Number(v) })}
                >
                  <SelectTrigger className="mt-2 bg-white/5 border-white/10 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0a0a12] border-white/10">
                    {HOURS.map((h) => (
                      <SelectItem key={h} value={String(h)}>{h}시</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-medium text-metal/60">분 (선택)</Label>
                <Input
                  type="number"
                  min={0}
                  max={59}
                  value={form.birthMinute}
                  onChange={(e) =>
                    updateForm({ birthMinute: Number(e.target.value) || 0 })
                  }
                  className="mt-2 bg-white/5 border-white/10 rounded-xl"
                />
              </div>
            </div>
            <p className="text-xs text-metal/50">모르시면 대략적인 시간으로 선택해주세요.</p>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            <div>
              <Label className="text-xs font-medium text-metal/60">성별</Label>
              <RadioGroup
                value={form.gender}
                onValueChange={(v) =>
                  updateForm({ gender: v as "male" | "female" })
                }
                className="flex gap-6 mt-2"
              >
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <RadioGroupItem value="female" className="border-white/20 data-[state=checked]:bg-wood data-[state=checked]:border-wood" />
                  <span>여성</span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <RadioGroupItem value="male" className="border-white/20 data-[state=checked]:bg-wood data-[state=checked]:border-wood" />
                  <span>남성</span>
                </label>
              </RadioGroup>
            </div>
            <div>
              <Label className="text-xs font-medium text-metal/60">양력 / 음력</Label>
              <RadioGroup
                value={form.calendarType}
                onValueChange={(v) =>
                  updateForm({ calendarType: v as "solar" | "lunar" })
                }
                className="flex gap-6 mt-2"
              >
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <RadioGroupItem value="solar" className="border-white/20 data-[state=checked]:bg-wood data-[state=checked]:border-wood" />
                  <span>양력</span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <RadioGroupItem value="lunar" className="border-white/20 data-[state=checked]:bg-wood data-[state=checked]:border-wood" />
                  <span>음력</span>
                </label>
              </RadioGroup>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between gap-4 mt-10">
        <Button
          variant="outline"
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          disabled={step === 1}
          className="flex-1"
        >
          <ChevronLeft className="h-4 w-4" />
          이전
        </Button>
        {step < 3 ? (
          <Button
            variant="primary"
            onClick={() => setStep((s) => s + 1)}
            className="flex-1"
          >
            다음
            <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button variant="primary" onClick={handleSubmit} className="flex-1">
            Reveal My Path
          </Button>
        )}
      </div>
    </motion.div>
  );
}
