---
name: hackathon-evaluation-system
version: 1.0
status: 에이전트준비
created_at: 2026-06-24
deadline: 2026-07-15
---

# 해커톤 평가 시스템 - PRD

## Problem Statement

현재 해커톤 평가는 종이/PDF 기반 평가표를 수동으로 처리하고 있습니다. 이로 인해:
- 심사 중 실시간 점수 집계가 불가능
- 최종 결과 정리에 시간이 오래 소요
- 심사위원들이 동시에 점수를 입력할 때 데이터 관리가 복잡함

조직위원(행사 운영진)은 평가가 진행되는 동안 실시간으로 순위를 확인하고 싶어 하고, 심사위원들은 편리한 웹 인터페이스로 빠르게 평가를 입력하기를 원합니다.

## Solution

웹 기반 평가 시스템을 구축하여:
- **심사위원**: 웹 폼으로 각 팀의 평가 항목별 점수를 입력하고 저장
- **시스템**: 모든 심사위원의 점수를 실시간으로 수집하여 평균값 계산 및 순위 자동 정렬
- **조직위원/관리자**: 대화면에서 실시간 순위판을 확인하고, 필요시 평가 항목을 수정할 수 있음
- **결과 관리**: 최종 점수를 JSON/XLSX로 내보내기

기술 스택: Next.js + TypeScript + Tailwind (프론트), Node.js API Routes (백), Supabase PostgreSQL + Realtime (데이터)

## User Stories

### 관리자 / 조직위원
1. 관리자로서, 평가 항목(예: 창의성, 기술력, 완성도, 발표력)을 추가할 수 있기를 원합니다. 각 항목마다 최대 배점을 설정하면 총점은 자동으로 100점이 되어야 합니다.
2. 관리자로서, 이미 만든 평가 항목을 수정하거나 삭제할 수 있기를 원합니다.
3. 관리자로서, 평가 항목을 수정했을 때 심사위원들의 화면에 즉시 반영되길 원합니다(새로고침 없이).
4. 관리자로서, 심사위원들의 평가 데이터를 조회할 수 있기를 원합니다.
5. 조직위원으로서, 큰 화면(프로젝터)에 실시간 순위판을 띄워 모든 참석자가 볼 수 있길 원합니다.
6. 조직위원으로서, 순위판이 심사위원의 평가 저장 후 2-3초 이내에 자동 업데이트되길 원합니다.

### 심사위원
7. 심사위원으로서, 평가할 팀을 드롭다운에서 선택할 수 있길 원합니다.
8. 심사위원으로서, 선택한 팀에 대해 각 평가 항목별로 점수를 입력할 수 있길 원합니다(예: 창의성 30/30).
9. 심사위원으로서, 내가 입력한 점수들의 합계를 실시간으로 볼 수 있길 원합니다.
10. 심사위원으로서, 모든 항목을 입력한 후 [저장하기] 버튼으로 평가를 제출할 수 있길 원합니다.
11. 심사위원으로서, 이전에 입력한 평가를 나중에 수정할 수 있길 원합니다.
12. 심사위원으로서, 관리자가 평가 항목을 변경했을 때 내 화면에서 자동으로 최신 항목 리스트를 볼 수 있길 원합니다.

### 시스템 / 데이터 관리
13. 시스템으로서, 같은 심사위원이 같은 팀을 여러 번 평가했을 때 마지막 입력이 이전 입력을 덮어써야 합니다(UPSERT 패턴).
14. 시스템으로서, 각 팀의 평균 점수를 자동으로 계산해야 합니다.
15. 시스템으로서, 팀들을 평균 점수 기준으로 내림차순 정렬하여 순위를 매겨야 합니다.
16. 시스템으로서, 클라이언트 입력값을 검증해야 합니다(점수 범위, 필드 존재 여부).
17. 시스템으로서, 서버에서도 입력값을 재검증하여 잘못된 데이터가 저장되지 않도록 해야 합니다.
18. 시스템으로서, 알 수 없는 팀_id가 들어오면 자동으로 새 팀을 생성해야 합니다(UUID 기반).
19. 시스템으로서, 알 수 없는 evaluator_id가 들어오면 자동으로 새 평가자를 생성하거나 세션 기반 ID를 사용해야 합니다.
20. 시스템으로서, 평가 항목이 없으면 404 에러를 반환해야 합니다.

### 최종 결과 / 내보내기
21. 관리자로서, 최종 결과를 JSON 형식으로 내보낼 수 있길 원합니다(팀별, 심사위원별, 점수).
22. 관리자로서, 최종 결과를 XLSX(엑셀) 형식으로 내보낼 수 있길 원합니다.
23. 관리자로서, 내보낸 파일에 각 팀별 평균 점수와 최종 순위가 포함되길 원합니다.

### 오류 처리
24. 시스템으로서, 점수가 최대 배점을 초과하면 400 에러를 반환해야 합니다.
25. 시스템으로서, 필수 필드가 없으면 400 에러를 반환해야 합니다.
26. 시스템으로서, 서버 오류(5xx)가 발생하면 모두 로깅하고 사용자에게는 "일시적 오류" 메시지를 보여야 합니다.

### 성능 / 안정성
27. 시스템으로서, 심사위원 10명과 팀 10개 규모에서 동시 평가를 처리할 수 있어야 합니다.
28. 시스템으로서, Supabase Realtime (WebSocket)을 통해 변경 사항을 2-3초 이내에 모든 클라이언트에 전달해야 합니다.
29. 시스템으로서, 네트워크가 끊겼을 때 클라이언트에서 3초 후 자동 재시도를 시도해야 합니다(최대 3회).
30. 시스템으로서, 재시도 실패 시 로컬 스토리지에 임시 저장하고 복구 후 동기화해야 합니다.

## Implementation Decisions

### 데이터 모델
- **Teams**: 팀 정보 (id, name, created_at)
- **EvaluationItems**: 평가 항목 (id, name, max_score, order, created_at, updated_at)
- **Scores**: 심사위원별 평가 점수 (id, evaluator_id, team_id, evaluation_item_id, score, created_at, updated_at)
  - `UNIQUE(evaluator_id, team_id, evaluation_item_id)` 제약으로 UPSERT 패턴 구현
- **Rankings**: 뷰로 구현 (teams와 scores를 JOIN하여 평균 점수와 순위 계산)

### API 엔드포인트 및 계약

**평가 항목 관리**
- `GET /api/evaluation-items` → { items: [...], total_score: 100 }
- `POST /api/evaluation-items` → { id, name, max_score, order, created_at }
- `PUT /api/evaluation-items/:id` → { id, name, max_score, order, updated_at }
- `DELETE /api/evaluation-items/:id` → { success: true }

**평가 제출**
- `POST /api/scores` 요청
  ```
  {
    team_id: string,
    evaluator_id: string,
    scores: [{ evaluation_item_id: string, score: number }]
  }
  ```
  응답: { success: true, total_score: number, saved_at: timestamp }

**조회 및 순위**
- `GET /api/scores/:team_id` → { team_id, team_name, evaluations: [...], average_score, evaluator_count }
- `GET /api/rankings` → { rankings: [{rank, team_id, team_name, average_score, evaluator_count}], total_teams, total_evaluators }

### Realtime 구현
- **Supabase Realtime**: PostgreSQL의 `INSERT`, `UPDATE`, `DELETE` 감지 → WebSocket으로 클라이언트에 전달
- **구독 대상 테이블**:
  - `evaluation_items`: 관리자 대시보드 + 심사위원 화면 자동 갱신
  - `scores`: 순위판 자동 업데이트
- **업데이트 빈도**: 2-3초 (즉시 반영이 아님)

### 페이지 / 화면 구조
- **관리자 대시보드** (`/admin`)
  - 평가 항목을 카드 형식으로 표시
  - [+ 새 항목 추가] 버튼
  - 각 항목별 [수정] [삭제] 버튼
  - Realtime 구독으로 변경 시 자동 갱신

- **심사위원 평가 화면** (`/evaluate`)
  - 팀 선택 드롭다운
  - 각 평가 항목별 숫자 입력 필드
  - 실시간 합계 표시
  - [저장하기] 버튼
  - Realtime 구독으로 항목 변경 시 자동 갱신

- **실시간 순위판** (`/rankings`)
  - 팀별 순위, 팀명, 평균 점수 표시
  - Realtime 구독으로 점수 변경 시 자동 갱신
  - 2-3초 내 업데이트

- **결과 내보내기** (`/admin/export`)
  - JSON 다운로드 버튼
  - XLSX 다운로드 버튼

### 입력 검증
**클라이언트 검증:**
- 점수 입력 필드에 `type="number"`, `min="0"`, `max="{배점}"` 지정
- 입력값이 범위를 벗어나면 자동으로 범위 내로 조정

**서버 검증:**
- 모든 필드 존재 여부 확인 (team_id, evaluator_id, scores 배열)
- 점수가 각 항목의 max_score를 초과하지 않는지 확인
- evaluation_item_id가 실제 존재하는지 확인
- 400 에러 응답에 상세한 에러 메시지 포함

### 에러 처리
- **400 Bad Request**: 입력 검증 실패 → { error: "ValidationError", message: "...", details: {...} }
- **404 Not Found**: 항목/팀을 찾을 수 없음 → { error: "NotFoundError", message: "..." }
- **500 Internal Server Error**: 서버 로그 기록 + 클라이언트에는 "일시적 오류" 메시지

### 네트워크 오류 처리
- 클라이언트: 3초 대기 후 자동 재시도 (최대 3회)
- 재시도 초과 시: 로컬 스토리지에 임시 저장
- 복구 후: 로컬 스토리지 데이터를 서버와 동기화

## Testing Decisions

### 테스트의 원칙
- **외부 동작만 테스트**: API의 요청/응답 계약, Realtime 구독의 이벤트, UI의 상호작용
- **구현 세부사항은 테스트 대상 아님**: 내부 함수, 상태 관리의 세부 로직

### 테스트할 모듈 (API 중심)

**1. API 엔드포인트 (최상위 시점)**
- `GET /api/evaluation-items`: 빈 목록, 다중 항목 조회
- `POST /api/evaluation-items`: 정상 추가, 입력 검증 실패(max_score 범위), 총점 계산
- `PUT /api/evaluation-items/:id`: 정상 수정, 404 에러
- `DELETE /api/evaluation-items/:id`: 정상 삭제
- `POST /api/scores`: 정상 저장, UPSERT(중복 입력), 입력 검증 실패, 알 수 없는 팀/항목 처리
- `GET /api/scores/:team_id`: 정상 조회, 빈 결과, 평균 점수 계산
- `GET /api/rankings`: 정상 조회, 순위 정렬

**2. Realtime 동기화 (중간 시점)**
- EvaluationItems 테이블 변경 감지 → 클라이언트에 broadcast
- Scores 테이블 변경 감지 → 순위 업데이트 broadcast

**3. 입력 검증 (중간 시점)**
- 클라이언트: 범위 초과 입력 자동 조정
- 서버: 검증 실패 시 400 에러

**4. UI 상호작용 (하위 시점, 선택 사항)**
- 팀 선택 → 평가 항목 로드
- 점수 입력 → 합계 실시간 계산
- [저장하기] → API 호출 + 성공/실패 처리

### 기존 코드의 테스트 패턴 참고
(현재 프로젝트가 새로 시작되므로, 회사의 일반적인 Next.js/API 테스트 패턴 적용)
- API 테스트: `supertest` 또는 `fetch` 기반
- Realtime 테스트: Supabase client 구독 시뮬레이션
- 통합 테스트: 실제 Supabase (또는 mock) + API

## Out of Scope

- **인증/인가**: 단일 행사 가정, 로그인/패스워드 불필요
- **모바일 최적화**: 현재는 데스크탑/태블릿 중심
- **상세 피드백 기능**: 각 평가항목별 의견/코멘트는 MVP에서 제외
- **심사위원 간 편차 분석**: 고급 통계 기능은 v2에서 진행
- **자동 점수 정규화**: 점수는 있는 그대로 기록
- **참관인 실시간 투표**: 별도 기능으로 v2에서 진행

## Further Notes

### 배포 및 운영
- Supabase 환경 설정 필요 (NEXT_PUBLIC_SUPABASE_URL, 키 등)
- Vercel에 배포
- 행사 전날(7/14) 최종 테스트: 평가 항목 생성, 심사위원 접속, 모의 평가 10명 동시 실행

### 성공 기준
- ✅ 심사위원 10명 동시 평가 가능
- ✅ 점수 → 순위판 반영 (2-3초 이내)
- ✅ 평가 항목 변경 → 모든 화면 자동 갱신
- ✅ 최종 결과 내보내기 성공

### 예상 개발 일정
| 주차 | 내용 | 소요 시간 |
|------|------|---------|
| 1주 | DB 스키마, Next.js 초기 설정, API 구현 | 26h |
| 2주 | 관리자 대시보드 + 평가 화면 UI | 26h |
| 3주 | Realtime, 내보내기, 테스트, 배포 | 26h |

---

**Status**: 에이전트준비
**Author**: Claude Code
**Date**: 2026-06-24
