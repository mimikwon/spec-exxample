# 해커톤 평가 시스템

웹 기반 해커톤 평가 시스템 MVP

## 설치 및 설정

### 1. 환경변수 설정

`.env.example`을 복사하여 `.env.local` 파일을 생성합니다.

```bash
cp .env.example .env.local
```

Supabase 프로젝트에서 다음 값들을 획득하여 `.env.local`에 설정합니다:

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase Anon Key
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase Service Role Key

### 2. 데이터베이스 스키마 생성

Supabase 대시보드에서 SQL Editor를 열고 `db/migrations/001_initial_schema.sql` 파일의 내용을 실행합니다.

또는 Supabase CLI를 사용:

```bash
supabase db push
```

### 3. 패키지 설치

```bash
npm install
```

### 4. 개발 서버 실행

```bash
npm run dev
```

http://localhost:3000 에서 애플리케이션이 시작됩니다.

## API 엔드포인트

### 헬스 체크
- `GET /api/health` - 서버 상태 확인

### 평가 항목 관리
- `GET /api/evaluation-items` - 모든 평가 항목 조회
- `POST /api/evaluation-items` - 새 평가 항목 추가
- `PUT /api/evaluation-items/:id` - 평가 항목 수정
- `DELETE /api/evaluation-items/:id` - 평가 항목 삭제

### 평가 제출
- `POST /api/scores` - 평가 저장 (UPSERT)

## 프로젝트 구조

```
.
├── pages/
│   ├── api/              # API 라우트
│   │   ├── health.ts
│   │   ├── evaluation-items.ts
│   │   └── scores.ts
│   ├── _app.tsx          # Next.js 앱 진입점
│   └── index.tsx         # 홈페이지
├── lib/
│   ├── types.ts          # TypeScript 타입 정의
│   └── supabase.ts       # Supabase 클라이언트 초기화
├── db/
│   └── migrations/       # 데이터베이스 마이그레이션
│       └── 001_initial_schema.sql
├── package.json
├── tsconfig.json
├── next.config.js
└── .env.example
```

## 개발 가이드

### 타입 정의

`lib/types.ts`에서 모든 API 요청/응답 타입을 정의합니다.

### API 작성

`pages/api/` 디렉토리에 새로운 API 라우트를 추가합니다.

```typescript
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // 구현
}
```

## 테스트

API 엔드포인트는 다음과 같이 테스트할 수 있습니다:

```bash
# 헬스 체크
curl http://localhost:3000/api/health

# 평가 항목 조회
curl http://localhost:3000/api/evaluation-items
```

## 라이선스

MIT
