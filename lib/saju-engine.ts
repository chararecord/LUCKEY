/**
 * LUCKEY - Saju Engine (만세력 변환 알고리즘 기초)
 * 생년월일시 입력 → 천간/지지 데이터로 매핑하는 기본 구조
 */

import { ILJU_CHARACTER_MAP } from "./ilju-characters";

// ============ 타입 정의 ============

export type HeavenlyStem = "갑" | "을" | "병" | "정" | "무" | "기" | "경" | "신" | "임" | "계";
export type EarthlyBranch = "자" | "축" | "인" | "묘" | "진" | "사" | "오" | "미" | "신" | "유" | "술" | "해";

export interface SajuPillar {
  heavenlyStem: HeavenlyStem;
  earthlyBranch: EarthlyBranch;
  label: string; // e.g. "갑자"
}

export interface SajuResult {
  yearPillar: SajuPillar;   // 년주
  monthPillar: SajuPillar;  // 월주
  dayPillar: SajuPillar;    // 일주 (일주 - Ilju)
  hourPillar: SajuPillar;   // 시주
}

export interface UserInput {
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  birthHour: number; // 0-23
  birthMinute: number;
  gender: "male" | "female";
  calendarType: "solar" | "lunar"; // 양력 / 음력
}

// ============ 천간/지지 상수 ============

export const HEAVENLY_STEMS: HeavenlyStem[] = [
  "갑", "을", "병", "정", "무", "기", "경", "신", "임", "계"
];

export const EARTHLY_BRANCHES: EarthlyBranch[] = [
  "자", "축", "인", "묘", "진", "사", "오", "미", "신", "유", "술", "해"
];

/** 천간 한자 (갑→甲, 을→乙, ...) */
export const HEAVENLY_STEMS_HANJA: Record<HeavenlyStem, string> = {
  갑: "甲", 을: "乙", 병: "丙", 정: "丁", 무: "戊",
  기: "己", 경: "庚", 신: "辛", 임: "壬", 계: "癸",
};

/** 지지 한자 (자→子, 축→丑, ...) */
export const EARTHLY_BRANCHES_HANJA: Record<EarthlyBranch, string> = {
  자: "子", 축: "丑", 인: "寅", 묘: "卯", 진: "辰", 사: "巳",
  오: "午", 미: "未", 신: "申", 유: "酉", 술: "戌", 해: "亥",
};

/** 천간 오행 (木火土金水) - CSS var(--wood) 등에 매핑 */
export type Ohang = "wood" | "fire" | "earth" | "metal" | "water";

export const HEAVENLY_STEMS_OHANG: Record<HeavenlyStem, Ohang> = {
  갑: "wood", 을: "wood", 병: "fire", 정: "fire", 무: "earth", 기: "earth",
  경: "metal", 신: "metal", 임: "water", 계: "water",
};

/** 지지 오행 (子亥=水, 寅卯=木, 巳午=火, 申酉=金, 辰戌丑未=土) */
export const EARTHLY_BRANCHES_OHANG: Record<EarthlyBranch, Ohang> = {
  자: "water", 축: "earth", 인: "wood", 묘: "wood", 진: "earth", 사: "fire",
  오: "fire", 미: "earth", 신: "metal", 유: "metal", 술: "earth", 해: "water",
};

// ============ 일주 기반 현대적 캐릭터 정의 ============

export interface IljuCharacter {
  emoji: string;
  title: string;
  description: string;
  traits: string[];
  compatibility: string[];
}

// ============ 핵심 함수 ============

/**
 * 양력 → 음력 변환 (간소화된 근사치)
 * 실제 만세력은 복잡한 천문 계산이 필요하므로, 여기서는 기본 구조만 제공
 */
function solarToLunar(year: number, month: number, day: number): { year: number; month: number; day: number } {
  // TODO: 실제 음력 변환 라이브러리 연동 (lunar-javascript 등)
  // 현재는 동일값 반환 (양력 = 음력 가정)
  return { year, month, day };
}

/**
 * 년주 계산
 * 기준: 2024년 = 갑진년(甲辰) = 60갑자 41번째 → index 40
 */
function calculateYearPillar(year: number): SajuPillar {
  const baseYear = 2024;
  const baseIndex = 40; // 갑진 = index 40 (0-indexed)
  const diff = year - baseYear;
  const index = ((baseIndex + diff) % 60 + 60) % 60;
  const stemIndex = index % 10;
  const branchIndex = index % 12;
  const label = HEAVENLY_STEMS[stemIndex] + EARTHLY_BRANCHES[branchIndex];
  return {
    heavenlyStem: HEAVENLY_STEMS[stemIndex],
    earthlyBranch: EARTHLY_BRANCHES[branchIndex],
    label,
  };
}

/**
 * 월주 계산 (절기 기반 근사)
 * 월지: 1월=丑, 2월=寅, 3월=卯, ... 12월=子 (입춘~소한)
 */
function calculateMonthPillar(year: number, month: number): SajuPillar {
  const branchIndex = month % 12; // 1→丑, 2→寅, 3→卯, ..., 12→子
  const branch = EARTHLY_BRANCHES[branchIndex];
  // 五虎遁: 년간에 따른 월간
  const yearStemIndex = HEAVENLY_STEMS.indexOf(calculateYearPillar(year).heavenlyStem);
  const stemIndex = (yearStemIndex * 2 + branchIndex) % 10;
  const stem = HEAVENLY_STEMS[stemIndex];
  return {
    heavenlyStem: stem,
    earthlyBranch: branch,
    label: stem + branch,
  };
}

/**
 * 일주 계산 (기준일로부터의 일수 차이)
 * 1900-01-01 = 갑술일(甲戌日) 기준 (만세력 표준)
 * UTC 사용: 타임존에 따라 날짜가 밀리지 않도록
 */
function calculateDayPillar(year: number, month: number, day: number): SajuPillar {
  const baseMs = Date.UTC(1900, 0, 1);
  const targetMs = Date.UTC(year, month - 1, day);
  const diffDays = Math.floor((targetMs - baseMs) / (1000 * 60 * 60 * 24));
  // 갑술=10번째, (diffDays + 10) % 60 → 1993-03-20 = 경자
  const index = ((diffDays + 10) % 60 + 60) % 60;
  const stemIndex = index % 10;
  const branchIndex = index % 12;
  const label = HEAVENLY_STEMS[stemIndex] + EARTHLY_BRANCHES[branchIndex];
  return {
    heavenlyStem: HEAVENLY_STEMS[stemIndex],
    earthlyBranch: EARTHLY_BRANCHES[branchIndex],
    label,
  };
}

/**
 * 시주 계산 (한국 표준시 기준 지지 매핑)
 * 자 23:30~01:30, 축 01:30~03:30, 인 03:30~05:30, ...
 */
function calculateHourPillar(dayPillar: SajuPillar, hour: number, minute: number): SajuPillar {
  const totalMinutes = hour * 60 + minute;
  const branchIndex = Math.floor(((totalMinutes + 30) % 1440) / 120) % 12;
  const branch = EARTHLY_BRANCHES[branchIndex];
  // 일간(日干)으로 시간(時干) 계산 - 오행 상생
  const dayStemIndex = HEAVENLY_STEMS.indexOf(dayPillar.heavenlyStem);
  const stemIndex = (dayStemIndex * 2 + branchIndex) % 10;
  const stem = HEAVENLY_STEMS[stemIndex];
  return {
    heavenlyStem: stem,
    earthlyBranch: branch,
    label: stem + branch,
  };
}

/**
 * 메인: 사용자 입력 → 사주 팔자 결과
 */
export function calculateSaju(input: UserInput): SajuResult {
  let { birthYear, birthMonth, birthDay } = input;

  if (input.calendarType === "lunar") {
    const lunar = solarToLunar(birthYear, birthMonth, birthDay);
    birthYear = lunar.year;
    birthMonth = lunar.month;
    birthDay = lunar.day;
  }

  const yearPillar = calculateYearPillar(birthYear);
  const monthPillar = calculateMonthPillar(birthYear, birthMonth);
  const dayPillar = calculateDayPillar(birthYear, birthMonth, birthDay);
  const hourPillar = calculateHourPillar(dayPillar, input.birthHour, input.birthMinute);

  return {
    yearPillar,
    monthPillar,
    dayPillar,
    hourPillar,
  };
}

/**
 * 일주(Ilju) 기반 현대적 캐릭터 반환
 */
export function getIljuCharacter(dayPillar: SajuPillar): IljuCharacter {
  return ILJU_CHARACTER_MAP[dayPillar.label] ?? ILJU_CHARACTER_MAP.default;
}
