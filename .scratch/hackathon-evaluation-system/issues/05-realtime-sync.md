---
title: Realtime 동기화 (WebSocket)
Status: 에이전트준비
Parent: .scratch/hackathon-evaluation-system/PRD.md
Blocked by: 02-evaluation-items-crud.md, 03-evaluator-input.md, 04-admin-dashboard.md
---

## What to build

Supabase Realtime을 사용하여 데이터베이스의 변경을 감지하고 모든 클라이언트에 자동으로 전파한다. 평가 항목 변경 시 즉시 반영되고, 평가 점수 저장 시 2-3초 내에 대시보드가 갱신된다.

## Acceptance criteria

- [ ] Supabase Realtime 연결 설정 (클라이언트)
- [ ] 구독: EvaluationItems 테이블
  - INSERT, UPDATE, DELETE 감지
  - 관리자 대시보드 및 심사위원 화면 즉시 갱신 (새로고침 없음)
- [ ] 구독: Scores 테이블
  - INSERT, UPDATE 감지
  - 관리자 대시보드의 팀별 평균, 진행도, 통계 자동 갱신 (2-3초)
- [ ] 웹소켓 연결 상태 모니터링
- [ ] 연결 끊김 시 자동 재연결 로직
- [ ] 에러 발생 시 콘솔 로그 및 사용자 피드백
- [ ] 페이지 언마운트 시 구독 해제

## Comments

User Stories: 3, 6, 12, 28, 29
