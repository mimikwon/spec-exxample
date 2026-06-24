---
title: 에러 처리 & 네트워크 복구
Status: 에이전트준비
Parent: .scratch/hackathon-evaluation-system/PRD.md
Blocked by: 03-evaluator-input.md, 06-export-results.md
---

## What to build

클라이언트와 서버의 완전한 에러 처리 및 네트워크 장애 시 자동 복구 로직. 사용자 입력 검증, 예상치 못한 에러 처리, 네트워크 끊김 시 자동 재시도 및 임시 저장 기능.

## Acceptance criteria

### 서버 입력 검증
- [ ] 모든 필수 필드 확인 (team_id, evaluator_id, scores)
- [ ] 점수 범위 검증 (0 ≤ score ≤ max_score)
- [ ] evaluation_item_id 존재 여부 확인
- [ ] 에러 응답 형식: { error: "ValidationError", message: "...", details: {...} }

### 클라이언트 입력 검증
- [ ] 점수 입력 필드: type="number", min="0", max="{배점}"
- [ ] 범위 초과 입력 자동 조정
- [ ] 필수 필드 입력 확인

### 네트워크 오류 처리
- [ ] 네트워크 끊김 감지 (fetch 실패)
- [ ] 자동 재시도: 3초 대기 후 최대 3회 재시도
- [ ] 재시도 3회 실패 시 로컬 스토리지에 임시 저장
- [ ] 재시도 모달/토스트 UI (진행 상황 표시)

### 복구 로직
- [ ] 네트워크 복구 감지 (온라인 이벤트)
- [ ] 로컬 스토리지 데이터 서버와 동기화
- [ ] 동기화 성공 후 로컬 스토리지 정리

### 서버 에러 (5xx)
- [ ] 모든 5xx 에러를 서버 로그에 기록
- [ ] 클라이언트에는 일반 메시지 반환: "일시적 오류 발생. 잠시 후 다시 시도해주세요"
- [ ] 사용자에게 에러 메시지 표시 (토스트)

## Comments

User Stories: 16-17, 24-30
