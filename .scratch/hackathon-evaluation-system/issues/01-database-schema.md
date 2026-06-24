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

## Comments

모든 다른 슬라이스를 시작하기 전에 완료되어야 함.
