---
title: 심사위원 평가 입력 화면 (UI + API)
Status: 에이전트준비
Parent: .scratch/hackathon-evaluation-system/PRD.md
Blocked by: 01-database-schema.md
---

## What to build

심사위원이 팀을 선택하고 평가 항목별로 점수를 입력한 후 저장하는 화면과 API 구현. UPSERT 패턴으로 같은 심사위원이 같은 팀을 여러 번 평가할 때 마지막 입력이 이전 입력을 덮어쓰도록 한다.

## Acceptance criteria

- [ ] API: POST /api/scores (평가 저장, UPSERT 패턴)
  - 요청: { team_id, evaluator_id, scores: [{ evaluation_item_id, score }] }
  - 응답: { success: true, total_score, saved_at }
- [ ] API: GET /api/scores/:team_id (특정 팀의 모든 평가 조회)
- [ ] UI: /evaluate 페이지 생성 (심사위원 평가 화면)
- [ ] UI: 팀 선택 드롭다운 (팀 목록 조회)
- [ ] UI: 각 평가 항목별 숫자 입력 필드 (type="number", min/max 지정)
- [ ] UI: 점수 입력 후 실시간 합계 표시 (로컬 계산)
- [ ] UI: [저장하기] 버튼 (API 호출)
- [ ] UI: 저장 성공/실패 피드백 메시지
- [ ] UI: 저장된 평가 불러오기 및 수정 가능
- [ ] Client validation: 점수가 범위를 벗어나면 자동으로 범위 내로 조정
- [ ] Server validation: 점수 범위, 필드 존재 여부, evaluation_item_id 존재 확인
- [ ] Unknown team handling: 새 팀_id가 들어오면 자동 생성 (UUID 기반)
- [ ] Unknown evaluator handling: 세션 또는 UUID 기반 evaluator_id 생성
- [ ] Error handling: 400, 404 에러 응답

## 구현 사항

### 완료된 항목
- ✅ API: POST /api/scores (평가 저장, UPSERT 패턴)
- ✅ API: GET /api/scores/:team_id (특정 팀의 모든 평가 조회)
- ✅ UI: /evaluate 페이지 (심사위원 평가 화면)
- ✅ UI: 팀 선택 드롭다운
- ✅ UI: 각 평가 항목별 숫자 입력 필드
- ✅ UI: 점수 입력 후 실시간 합계 표시
- ✅ UI: [저장하기] 버튼 (API 호출)
- ✅ UI: 저장 성공/실패 피드백 메시지
- ✅ Client validation: 범위 초과 시 자동 조정
- ✅ Server validation: 점수 범위, 필드 존재, item_id 확인
- ✅ Unknown team handling: 새 팀_id 자동 생성
- ✅ Unknown evaluator handling: UUID 기반 ID 생성
- ✅ Error handling: 400, 404 에러 응답
- ✅ LocalStorage: evaluator_id 자동 관리

### 파일
- `pages/evaluate.tsx` - 심사위원 평가 입력 화면 UI

### 기능
- 팀 선택 드롭다운
- 항목별 점수 입력 필드 (type=number, min/max)
- 실시간 점수 합계 계산
- 범위 초과 입력 자동 조정
- 저장 성공/실패 피드백
- 평가자 ID 자동 생성 및 로컬스토리지 저장
- 모바일 반응형 디자인

## Comments

User Stories: 7-12, 13, 16-17
