"use client";

import Link from "next/link";
import { LuckeyHeader } from "@/components/ui/luckey-header";
import { AnalyzeStepperForm } from "@/components/analyze/analyze-stepper-form";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

export default function AnalyzePage() {
  return (
    <main className="relative min-h-screen">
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

      <div className="relative z-10 min-h-screen flex flex-col justify-between p-6 md:p-10">
        <LuckeyHeader />

        <div className="flex-grow flex flex-col justify-end">
          <div className="glass-card mb-4 md:mb-6 max-w-lg mx-auto w-full">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="mb-6 -ml-1 text-metal/70 hover:text-metal"
            >
              <Link href="/" className="flex items-center gap-1.5">
                <ChevronLeft className="h-4 w-4" />
                홈으로
              </Link>
            </Button>
            <AnalyzeStepperForm />
          </div>
        </div>
      </div>
    </main>
  );
}
