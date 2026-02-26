"use client";

import { useParams } from "next/navigation";
import { LuckeyResultCard } from "@/components/result/luckey-result-card";

export default function ResultPage() {
  const params = useParams();
  const id = params.id as string;

  return <LuckeyResultCard resultId={id} />;
}
