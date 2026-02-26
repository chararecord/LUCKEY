# LUCKEY! 🔮

MZ세대를 타겟으로 한 현대적인 사주 풀이 웹 서비스.  
전통적인 무속이 아닌, 세련된 심리 테스트/데이터 분석 앱 같은 브랜딩.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Lucide React
- **State**: TanStack Query (React Query)
- **Components**: Radix UI 기반 커스텀 컴포넌트
- **Animation**: Framer Motion

## 시작하기

```bash
npm install
npm run dev
```

[http://localhost:3003](http://localhost:3003) 에서 확인하세요.

## 프로젝트 구조

```
LUCKEY/
├── app/
│   ├── layout.tsx           # 루트 레이아웃 (다크 모드)
│   ├── page.tsx             # 랜딩 페이지
│   ├── globals.css
│   ├── analyze/
│   │   └── page.tsx         # 입력 폼 (Stepper)
│   └── result/
│       └── [id]/
│           └── page.tsx     # 결과 페이지 (행운의 카드)
├── components/
│   ├── ui/                  # 공통 UI 컴포넌트
│   │   ├── button.tsx, card.tsx, input.tsx, label.tsx
│   │   ├── select.tsx, radio-group.tsx
│   │   ├── luckey-header.tsx
│   │   ├── luckey-constellation.tsx   # 별자리 시각화
│   │   ├── luckey-radar.tsx          # 특성 레이더 차트
│   │   └── sparkle-overlay.tsx
│   ├── analyze/             # Stepper Form
│   │   └── analyze-stepper-form.tsx
│   ├── result/              # Luckey Result Card
│   │   └── luckey-result-card.tsx
│   └── providers/           # Query, Theme Provider
│       ├── query-provider.tsx
│       └── theme-provider.tsx
├── lib/
│   ├── utils.ts
│   ├── saju-engine.ts       # 만세력 변환, 일주 계산
│   └── ilju-characters.ts   # 60갑자 일주 캐릭터 정의
├── tailwind.config.ts
├── next.config.ts
└── postcss.config.mjs
```

## 주요 기능

1. **Stepper Form**: 생년월일시, 성별, 양력/음력 입력
2. **Saju Engine**: 천간/지지 매핑, 일주(Ilju) 계산, 60갑자 캐릭터 매칭
3. **행운의 카드**: 인스타 공유 최적화 1:1 레이아웃, 별자리·레이다 시각화

## 브랜드 컬러

- **Deep Purple**: `#6B21A8`, `#4C1D95`, `#3B0764`
- **Electric Gold**: `#F59E0B`, `#FCD34D`
