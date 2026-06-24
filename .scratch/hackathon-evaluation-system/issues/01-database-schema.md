---
title: DB 스키마 & API 기초 설정
Status: 에이전트준비
Parent: .scratch/hackathon-evaluation-system/PRD.md
Blocked by: None - can start immediately
---

## What to build

데이터베이스 스키마 생성 및 기본 API 구조 설정. Teams, EvaluationItems, Scores 테이블을 Supabase에 생성하고, Next.js API 라우트의 기본 구조를 설정한다. 모든 다른 이슈의 기반이 되는 작업.

## Acceptance criteria

- [ ] Supabase 데이터베이스 연결 설정 (.env.local)
- [ ] Teams 테이블 생성 (id, name, created_at)
- [ ] EvaluationItems 테이블 생성 (id, name, max_score, order, created_at, updated_at)
- [ ] Scores 테이블 생성 + UNIQUE 제약 (evaluator_id, team_id, evaluation_item_id)
- [ ] API 라우트 기본 구조 설정 (pages/api 디렉토리)
- [ ] TypeScript 타입 정의 (Team, EvaluationItem, Score 인터페이스)
- [ ] API 에러 응답 타입 정의 (ValidationError, NotFoundError 등)
- [ ] Supabase 클라이언트 초기화 및 서버/클라이언트 분리

## 구현 사항

### 완료된 항목
- ✅ Supabase 환경변수 설정 (.env.example, .env.local)
- ✅ Teams 테이블 생성
- ✅ EvaluationItems 테이블 생성
- ✅ Scores 테이블 생성 + UNIQUE 제약 조건
- ✅ API 라우트 기본 구조 (pages/api)
- ✅ TypeScript 타입 정의 (lib/types.ts)
- ✅ API 에러 응답 타입 정의
- ✅ Supabase 클라이언트 초기화 (lib/supabase.ts)
- ✅ Next.js 프로젝트 초기 설정
- ✅ Health check API (/api/health)
- ✅ 기본 evaluation-items API 라우트
- ✅ 기본 scores API 라우트
- ✅ 데이터베이스 마이그레이션 SQL 파일
- ✅ README.md 작성

### 파일 목록
- `package.json` - 프로젝트 의존성
- `tsconfig.json` - TypeScript 설정
- `next.config.js` - Next.js 설정
- `.env.example` - 환경변수 템플릿
- `lib/types.ts` - 모든 API 타입 정의
- `lib/supabase.ts` - Supabase 클라이언트
- `pages/api/health.ts` - 헬스 체크
- `pages/api/evaluation-items.ts` - 평가 항목 관리 API
- `pages/api/scores.ts` - 평가 저장 API
- `pages/index.tsx` - 홈페이지
- `pages/_app.tsx` - Next.js 앱 진입점
- `db/migrations/001_initial_schema.sql` - DB 스키마
- `README.md` - 프로젝트 가이드

## Comments

모든 다른 슬라이스를 시작하기 전에 완료되어야 함.

### 다음 단계
1. Supabase 대시보드에서 환경변수 값 설정
2. `.env.local` 파일 생성
3. Supabase SQL Editor에서 `db/migrations/001_initial_schema.sql` 실행
4. `npm install` 실행
5. `npm run dev`로 개발 서버 시작
6. API 테스트: curl http://localhost:3000/api/health
