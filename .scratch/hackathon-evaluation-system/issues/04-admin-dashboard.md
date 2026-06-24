---
title: 관리자 대시보드 - 평가 현황 조회
Status: 에이전트준비
Parent: .scratch/hackathon-evaluation-system/PRD.md
Blocked by: 02-evaluation-items-crud.md, 03-evaluator-input.md
---

## What to build

관리자가 평가 진행 상황을 실시간으로 파악할 수 있는 대시보드. 팀별 평균 점수, 심사위원별 평가 완료 여부, 평가 항목별 통계를 한 화면에서 조회한다.

## Acceptance criteria

- [ ] API: GET /api/admin/dashboard (통합 현황 조회)
  - 응답: { teams_summary, evaluator_progress, item_statistics, total_teams, total_evaluators, last_updated }
- [ ] UI: 관리자 대시보드 확장 (/admin 페이지 기존 항목 유지)
- [ ] UI: 팀별 현황 섹션
  - 각 팀의 평균 점수 표시
  - 평가자 수 표시
  - 순위 표시 (평균 점수 기준 내림차순)
- [ ] UI: 심사위원별 진행도 섹션
  - 각 심사위원의 이름
  - 완료한 팀 목록 또는 진행 바
  - 남은 팀 개수
- [ ] UI: 항목별 통계 섹션
  - 각 평가 항목의 평균값, 최고값, 최저값 표시
- [ ] Ranking 계산: 평균 점수 기준으로 팀들을 내림차순 정렬
- [ ] UI: 대시보드 탭 구분 (항목 관리 / 현황 조회)

## Comments

User Stories: 4-8, 14-15
