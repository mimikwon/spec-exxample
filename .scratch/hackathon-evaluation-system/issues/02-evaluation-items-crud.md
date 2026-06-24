---
title: 평가 항목 관리 (CRUD) - 관리자 대시보드
Status: 에이전트준비
Parent: .scratch/hackathon-evaluation-system/PRD.md
Blocked by: 01-database-schema.md
---

## What to build

관리자가 평가 항목을 추가, 수정, 삭제할 수 있는 UI와 API 구현. 카드 형식의 관리자 대시보드에서 평가 항목을 관리하고, 총점이 자동으로 100점이 되도록 계산한다.

## Acceptance criteria

- [ ] API: GET /api/evaluation-items (모든 항목 조회, total_score 포함)
- [ ] API: POST /api/evaluation-items (새 항목 추가, max_score 유효성 검증)
- [ ] API: PUT /api/evaluation-items/:id (항목 수정)
- [ ] API: DELETE /api/evaluation-items/:id (항목 삭제)
- [ ] UI: /admin 페이지 생성 (관리자 대시보드 기본 레이아웃)
- [ ] UI: 평가 항목 카드 형식 표시 (이름, 배점)
- [ ] UI: [+ 새 항목 추가] 버튼 및 모달 또는 폼
- [ ] UI: 각 항목별 [수정], [삭제] 버튼
- [ ] UI: 총점 자동 계산 및 표시
- [ ] Server validation: max_score는 1-100 범위 검증
- [ ] Error handling: 400, 404 에러 응답 (ValidationError, NotFoundError)

## 구현 사항

### 완료된 항목
- ✅ API: GET /api/evaluation-items (조회, total_score 포함)
- ✅ API: POST /api/evaluation-items (추가, max_score 유효성 검증)
- ✅ API: PUT /api/evaluation-items/:id (수정)
- ✅ API: DELETE /api/evaluation-items/:id (삭제)
- ✅ UI: /admin 페이지 (관리자 대시보드)
- ✅ UI: 평가 항목 카드 형식 표시
- ✅ UI: [+ 새 항목 추가] 버튼 및 모달
- ✅ UI: 각 항목별 [수정], [삭제] 버튼
- ✅ UI: 총점 자동 계산 및 표시
- ✅ Server validation: max_score 1-100 범위 검증
- ✅ Error handling: 400, 404 에러 응답

### 파일
- `pages/admin.tsx` - 관리자 대시보드 UI

### 기능
- 카드 그리드 레이아웃으로 평가 항목 표시
- 모달을 통한 항목 추가/수정
- 실시간 총점 계산
- 로딩 상태 관리
- 에러 처리

## Comments

User Stories: 1-3
