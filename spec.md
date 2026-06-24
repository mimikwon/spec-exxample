# 해커톤 평가 시스템 - MVP Spec (최종 상세)

**작성일**: 2026-06-24 (최종 상세 작성)  
**개발 기한**: 3주 (2026-07-15)  
**상태**: MVP (Minimum Viable Product)  
**버전**: 2.0 (종합 개선)

---

## 1️⃣ 문제

### 현재 상황
- 평가표를 문서(종이/PDF)로 받아서 수동으로 점수 기록
- 심사 중 실시간 점수 집계 불가능
- 최종 결과 정리에 시간 소요

### 해결 목표
**웹 기반 평가 시스템으로 실시간 점수 자동 집계**
- 심사위원이 웹에서 즉시 평가 입력
- 점수가 실시간으로 합산되고 순위 자동 정렬
- 조직위원이 실시간 순위 확인 가능

---

## 👥 2️⃣ 사용자 (페르소나)

### 심사위원
- **수**: 약 10명 (변동 가능)
- **역할**: 해커톤 프로젝트 평가
- **사용 시점**: 해커톤 발표 날 라이브 평가 + 평가 조정 시간
- **접근 기기**: 노트북, 태블릿, 데스크탑

### 참가팀
- **수**: 10팀 (변동 가능)

### 조직위원 / 관리자
- 평가 항목 설정/수정 (사전 또는 행사 중)
- 실시간 평가 현황 파악: 팀별 점수, 심사위원 진행도, 항목별 통계
- 행사 진행 중 일정 조정 및 최종 수상자 결정
- 최종 결과 관리 및 내보내기

---

## 🎁 3️⃣ 핵심 기능 (MVP)

### 필수 기능 (4가지)

#### 1. 관리자 대시보드 - 평가 항목 설정
- 평가 항목 추가/수정/삭제 (웹 UI, 카드 형식)
- 각 항목별 배점 설정 (예: 창의성 30점, 기술력 40점 등)
- 총 100점 만점으로 자동 계산
- **Realtime**: 항목 변경 → 모든 화면에 즉시 반영

#### 2. 심사위원 평가 화면
- 팀 선택 후 각 항목별로 점수 입력 (간단한 폼)
- 모든 평가 항목을 한 번에 저장
- 입력 필드: 각 항목별 숫자 입력 (예: 30/30)
- 실시간 점수 합계 표시 (로컬)
- 저장 버튼으로 평가 제출
- **UI**: 팀 드롭다운 → 점수 입력 → [저장]
- **Realtime**: 관리자가 항목을 변경하면, 평가 항목 리스트 자동 갱신

#### 3. 관리자 대시보드 - 실시간 평가 현황
- 각 팀별 현재 평균 점수 (심사위원별 점수 평균)
- 각 심사위원의 평가 완료 여부 (어느 팀을 완료했는지)
- 평가 항목별 통계 (평균값, 최고값, 최저값)
- **Realtime**: 심사위원 평가 저장 → 2-3초 이내 대시보드 자동 업데이트
- 행사 진행 중 관리자가 현황을 파악하고 일정 조정 및 수상자 결정에 활용

#### 4. 점수 수정 및 최종 결과 내보내기
- 평가 중 심사위원 점수 수정 가능 (관리자)
- 최종 결과 내보내기 (.xlsx 또는 JSON)
  - 각 팀별 심사위원 개별 점수
  - 평균 점수, 최종 순위

---

## 🚫 4️⃣ 제외 범위 (v2에서 진행)

### V2에서 할 것들
- [ ] 상세 피드백/의견 입력 기능
- [ ] 심사위원 간 점수 편차 분석
- [ ] 자동 점수 정규화
- [ ] 인증 시스템 (로그인/패스워드)
- [ ] 모바일 대응
- [ ] **해커톤 참관인 실시간 투표 기능**

### MVP에서 제외
- 비인증 관리 (단일 행사 가정)
- 복잡한 통계 분석
- 모바일 최적화

---

## ✅ 5️⃣ 성공 기준

### 라이브 행사에서 확인할 체크리스트
- [ ] 심사위원 10명이 동시에 10팀 평가 완료
- [ ] 관리자 대시보드에서 팀별 평균 점수를 실시간으로 확인 (2-3초 이내)
- [ ] 관리자가 각 심사위원의 평가 완료 여부를 실시간으로 확인
- [ ] 평가 항목별 통계(평균값, 최고값, 최저값)를 대시보드에서 조회 가능
- [ ] 평가 항목이 관리자에서 변경 → 심사위원 화면에 실시간 반영
- [ ] 평가 중에 점수 수정 가능
- [ ] 최종 결과 내보내기 성공
- [ ] 관리자가 현재까지의 데이터로 일정 조정 및 수상자 결정 가능
- [ ] 심사위원 수 변동 가능 (유연한 구조)

### 테스트 시나리오
**심사위원 10명 동시 평가 시뮬레이션**
- 10명이 동시에 다른 팀을 평가
- 점수가 실시간으로 순위판에 반영 (2-3초 이내)
- 순위 자동 정렬 확인
- 평가 항목 변경 시 즉시 모든 화면에 반영 확인

---

## 🛠️ 6️⃣ 기술 스택

| 항목 | 기술 | 비고 |
|------|------|------|
| **Frontend** | Next.js 16, React 19, TypeScript, Tailwind CSS | 기존 프로젝트 스택 유지 |
| **Backend** | Node.js (API Routes in Next.js) | 기존 경험 있음 |
| **Database** | Supabase (PostgreSQL) | 기존 경험 있음 |
| **실시간** | Supabase Realtime (WebSocket) | 2가지 용도 활용 |
| **호스팅** | Vercel | 기존 계획 |

### 왜 이 스택인가?
- Next.js API Routes로 백엔드 구현 (별도 서버 불필요)
- Supabase Realtime으로 실시간 순위 + 항목 업데이트
- 모두 팀의 기존 경험으로 빠른 개발 가능

---

## 📡 7️⃣ API 엔드포인트

### 평가 항목 관리 (관리자)
```
GET    /api/evaluation-items              # 모든 평가 항목 조회
POST   /api/evaluation-items              # 새 평가 항목 추가
PUT    /api/evaluation-items/:id          # 평가 항목 수정
DELETE /api/evaluation-items/:id          # 평가 항목 삭제
```

### 심사위원 평가 제출
```
POST /api/scores                          # 평가 저장 (모든 항목 한 번에)
```

### 조회 & 관리자 대시보드
```
GET    /api/scores/:team_id               # 특정 팀의 모든 심사위원 점수 조회
GET    /api/admin/dashboard               # 관리자 대시보드: 팀별 평균, 심사위원 진행도, 항목별 통계
```

---

## 📊 8️⃣ API 요청/응답 스키마 상세

### 평가 항목 추가
```json
POST /api/evaluation-items

요청:
{
  "name": "창의성",
  "max_score": 30
}

응답 (성공 201):
{
  "id": "item-uuid-1",
  "name": "창의성",
  "max_score": 30,
  "order": 1,
  "created_at": "2026-07-15T10:00:00Z"
}

응답 (에러 400):
{
  "error": "ValidationError",
  "message": "max_score는 1-100 사이여야 합니다",
  "field": "max_score"
}
```

### 평가 항목 조회
```json
GET /api/evaluation-items

응답 (성공 200):
{
  "items": [
    {
      "id": "item-uuid-1",
      "name": "창의성",
      "max_score": 30,
      "order": 1
    },
    {
      "id": "item-uuid-2",
      "name": "기술력",
      "max_score": 40,
      "order": 2
    }
  ],
  "total_score": 100
}
```

### 평가 저장
```json
POST /api/scores

요청:
{
  "team_id": "team-001",
  "evaluator_id": "evaluator-01",
  "scores": [
    { "evaluation_item_id": "item-1", "score": 30 },
    { "evaluation_item_id": "item-2", "score": 40 },
    { "evaluation_item_id": "item-3", "score": 20 },
    { "evaluation_item_id": "item-4", "score": 10 }
  ]
}

응답 (성공 201):
{
  "success": true,
  "message": "평가가 저장되었습니다",
  "total_score": 100,
  "saved_at": "2026-07-15T10:05:30Z"
}

응답 (에러 400):
{
  "error": "ValidationError",
  "message": "점수가 배점을 초과했습니다",
  "details": {
    "field": "item-2",
    "expected_max": 40,
    "received": 45
  }
}
```

### 특정 팀의 모든 심사위원 점수 조회
```json
GET /api/scores/team-001

응답 (성공 200):
{
  "team_id": "team-001",
  "team_name": "팀A",
  "evaluations": [
    {
      "evaluator_id": "evaluator-01",
      "evaluator_name": "심사위원1",
      "scores": [
        {
          "evaluation_item_id": "item-1",
          "item_name": "창의성",
          "score": 30
        },
        {
          "evaluation_item_id": "item-2",
          "item_name": "기술력",
          "score": 40
        }
      ],
      "total": 100,
      "submitted_at": "2026-07-15T10:05:30Z"
    },
    {
      "evaluator_id": "evaluator-02",
      "evaluator_name": "심사위원2",
      "scores": [
        { "evaluation_item_id": "item-1", "item_name": "창의성", "score": 28 },
        { "evaluation_item_id": "item-2", "item_name": "기술력", "score": 38 }
      ],
      "total": 97,
      "submitted_at": "2026-07-15T10:06:00Z"
    }
  ],
  "average_score": 98.5,
  "evaluator_count": 2
}
```

### 관리자 대시보드 조회
```json
GET /api/admin/dashboard

응답 (성공 200):
{
  "teams_summary": [
    {
      "team_id": "team-001",
      "team_name": "팀A",
      "average_score": 98.5,
      "evaluator_count": 2,
      "rank": 1
    },
    {
      "team_id": "team-002",
      "team_name": "팀B",
      "average_score": 95.3,
      "evaluator_count": 2,
      "rank": 2
    }
  ],
  "evaluator_progress": [
    {
      "evaluator_id": "evaluator-01",
      "evaluator_name": "심사위원1",
      "completed_teams": ["team-001", "team-002", "team-003"],
      "remaining_teams": ["team-004", "team-005"]
    },
    {
      "evaluator_id": "evaluator-02",
      "evaluator_name": "심사위원2",
      "completed_teams": ["team-001"],
      "remaining_teams": ["team-002", "team-003", "team-004", "team-005"]
    }
  ],
  "item_statistics": [
    {
      "evaluation_item_id": "item-1",
      "item_name": "창의성",
      "average_score": 28.5,
      "max_score": 30,
      "highest_score": 30,
      "lowest_score": 25
    },
    {
      "evaluation_item_id": "item-2",
      "item_name": "기술력",
      "average_score": 38.2,
      "max_score": 40,
      "highest_score": 40,
      "lowest_score": 35
    }
  ],
  "total_teams": 10,
  "total_evaluators": 10,
  "last_updated": "2026-07-15T10:06:30Z"
}
```

---

## 🎨 9️⃣ UI 화면 설계

### 관리자 대시보드
```
┌────────────────────────────────────────────────┐
│  관리자 대시보드                                │
├────────────────────────────────────────────────┤
│                                                │
│  [평가 항목 관리]  [현황 조회]  [결과 내보내기]│
│                                                │
│  ─ 평가 항목 설정 ─                           │
│  ┌──────────────┐  ┌──────────────┐          │
│  │  창의성      │  │  기술력      │          │
│  │  배점: 30점  │  │  배점: 40점  │          │
│  │ [수정][삭제] │  │ [수정][삭제] │          │
│  └──────────────┘  └──────────────┘          │
│  [+ 새 항목 추가]                             │
│                                                │
│  ─ 팀별 현황 (실시간) ─                       │
│  팀A       평균: 98.5점  평가자: 2명          │
│  팀B       평균: 95.3점  평가자: 2명          │
│  ...                                          │
│                                                │
│  ─ 심사위원별 진행도 ─                        │
│  심사위원1  [●●●●●○○○○○] 5/10 완료        │
│  심사위원2  [●●○○○○○○○○] 2/10 완료        │
│  ...                                          │
│                                                │
│  ─ 항목별 통계 ─                              │
│  창의성: 평균 28.5점 (최고: 30, 최저: 25)   │
│  기술력: 평균 38.2점 (최고: 40, 최저: 35)   │
│  ...                                          │
│                                                │
└────────────────────────────────────────────────┘
```
**Realtime**: 항목 추가/수정/삭제 → 즉시 반영, 점수 저장 → 2-3초 내 대시보드 갱신

### 심사위원 평가 화면 (간단한 폼)
```
┌─────────────────────────────────────┐
│  평가 입력                          │
├─────────────────────────────────────┤
│                                     │
│  평가 대상 팀: [▼ 팀A 선택]        │
│                                     │
│  창의성        [__30__] / 30점     │
│  기술력        [__40__] / 40점     │
│  완성도        [__20__] / 20점     │
│  발표력        [__10__] / 10점     │
│                                     │
│  💰 총점: 100 / 100점              │
│                                     │
│                        [저장하기]   │
│                                     │
└─────────────────────────────────────┘
```
**Realtime**: 관리자가 항목을 변경하면, 평가 항목 리스트 자동 갱신

---

## 🔄 1️⃣0️⃣ Realtime 구현 범위

### 1️⃣ 관리자 대시보드 - 심사위원 평가 반영
```
흐름:
심사위원이 평가 저장 (POST /api/scores)
    ↓
Supabase Realtime이 Scores 테이블 변경 감지
    ↓
관리자 대시보드 자동 업데이트 (2-3초 이내)
    ↓
관리자가 팀별 평균 점수, 심사위원 진행도, 항목별 통계를 실시간으로 확인
```

### 2️⃣ 평가 항목 변경 - 관리자 대시보드 + 심사위원 화면 반영
```
흐름:
관리자가 항목 추가/수정/삭제 (관리자 대시보드)
    ↓
Supabase Realtime이 EvaluationItems 테이블 변경 감지
    ↓
- 관리자 대시보드 자동 갱신
- 심사위원 평가 화면의 항목 리스트도 자동 갱신
    ↓
심사위원이 새로고침 없이 최신 항목으로 평가
```

### 기술 구현
- **Supabase Realtime**: PostgreSQL 변경 감지 (WebSocket)
- **업데이트 빈도**: 2-3초 (즉시는 아니지만 충분히 빠름)
- **대상 테이블**: Scores, EvaluationItems

---

## ⚠️ 1️⃣1️⃣ 에러 & 엣지 케이스 처리

### 동시성 처리 (같은 심사위원이 같은 팀을 여러 번 평가)
**전략**: UPDATE (UPSERT 패턴)

```sql
INSERT INTO scores (evaluator_id, team_id, evaluation_item_id, score, created_at, updated_at)
VALUES (?, ?, ?, ?, NOW(), NOW())
ON CONFLICT (evaluator_id, team_id, evaluation_item_id) 
DO UPDATE SET score = ?, updated_at = NOW()
```

**흐름**:
```
1차: 심사위원1이 팀A 평가 저장 (창의성 30, 기술력 40)
2차: 심사위원1이 팀A 재평가 (창의성 35, 완성도 20)
결과: 
- 창의성: 30 → 35 (수정)
- 기술력: 40 (유지)
- 완성도: 20 (추가)
```

### 입력 검증 (클라이언트 + 서버)

**클라이언트**:
```html
<input 
  type="number" 
  min="0" 
  max="30" 
  placeholder="0-30점"
  onChange={(e) => {
    const val = parseInt(e.target.value);
    if (val < 0) setScore(0);
    if (val > 30) setScore(30);
  }}
/>
```

**서버**:
```json
POST /api/scores
요청: { "score": 45 } (max_score는 40인데 45 입력)

응답 (에러 400):
{
  "error": "ValidationError",
  "message": "점수가 배점을 초과했습니다",
  "details": {
    "evaluation_item_id": "item-2",
    "item_name": "기술력",
    "expected_max": 40,
    "received": 45
  }
}
```

### 필수 데이터 처리 (자동 생성)

**팀이 없으면**:
```json
POST /api/scores
요청: { "team_id": "team-unknown", ... }

처리: team_id가 없으면 자동으로 새 팀 생성
- 팀명: "Team_{UUID}" (예: "Team_a1b2c3d4")

응답 (성공 201):
{
  "success": true,
  "team_created": true,
  "team_id": "team-auto-uuid",
  "team_name": "Team_a1b2c3d4"
}
```

**심사위원이 없으면**:
```
evaluator_id가 비어있거나 없으면:
- 자동으로 UUID 생성 (예: "evaluator-{UUID}")
- 또는 클라이언트에서 Session/Cookie 기반 ID 생성
```

**평가 항목이 없으면**:
```json
POST /api/scores
요청: { "evaluation_item_id": "item-unknown", ... }

응답 (에러 404):
{
  "error": "NotFoundError",
  "message": "평가 항목을 찾을 수 없습니다",
  "evaluation_item_id": "item-unknown"
}
```

### 네트워크 오류 처리
- **연결 끊김**: 클라이언트에서 3초 후 자동 재시도 (최대 3회)
- **실패 시**: 로컬 스토리지에 임시 저장, 복구 후 동기화

### 서버 에러 (5xx)
```
500 Internal Server Error:
- 모든 5xx 에러는 서버 로그 기록
- 사용자에게는 "일시적 오류 발생. 잠시 후 다시 시도해주세요" 메시지
```

---

## 🚀 1️⃣2️⃣ 배포 & 운영 가이드

### 환경변수 설정 (.env.local)

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...

# 앱 설정
NEXT_PUBLIC_APP_NAME=해커톤평가시스템
NEXT_PUBLIC_REALTIME_DELAY_MS=2000  # Realtime 업데이트 딜레이 (2-3초)
NEXT_PUBLIC_MAX_EVALUATORS=10       # 최대 심사위원 수
NEXT_PUBLIC_MAX_TEAMS=10            # 최대 팀 수

# 배포 환경
NODE_ENV=production
```

### Vercel 배포 절차

**Step 1: GitHub 푸시**
```bash
git add .
git commit -m "Initial commit: 해커톤 평가 시스템 MVP"
git push origin main
```

**Step 2: Vercel 프로젝트 연결**
- https://vercel.com 접속
- "Add New" → "Project"
- GitHub 계정 연동, 프로젝트 선택

**Step 3: 환경변수 설정 (Vercel Dashboard)**
- Settings → Environment Variables
- 위의 .env.local 값들 입력

**Step 4: 배포**
- Deploy 버튼 클릭
- 배포 URL: https://spec-exxample.vercel.app (예시)

### 행사당일 준비 체크리스트 (7/15)

**📅 7월 14일 (행사 전날)**
- [ ] Supabase 평가 항목 최종 생성 (관리자 대시보드 테스트)
- [ ] 심사위원 10명의 노트북에 URL 공유
- [ ] 각 심사위원이 평가 화면에 접속 가능 확인
- [ ] 관리자 대시보드가 정상 작동하는지 확인
- [ ] 네트워크 안정성 테스트 (모의 평가 10명 동시)

**⏰ 7월 15일 (행사 당일)**

**10:00 - 행사 시작 전 (30분)**
- [ ] Supabase 상태 확인
- [ ] Vercel 배포 상태 확인 (green status)
- [ ] 관리자 대시보드 접속 및 정상 작동 확인
- [ ] 심사위원 10명 모두 평가 화면 접속 테스트
- [ ] "테스트" 팀으로 1명이 평가 입력 → 관리자 대시보드에 반영 확인

**10:30 - 실제 평가 시작**
- [ ] 관리자: 평가 항목 최종 확인 (삭제/수정 금지)
- [ ] 심사위원들: 각자 팀별로 평가 입력 시작
- [ ] 관리자: 대시보드 모니터링 (팀별 점수, 심사위원 진행도 확인)

**12:00 - 평가 완료 후**
- [ ] 모든 팀이 10명 심사위원으로부터 평가받았는지 확인
- [ ] 평가 데이터 백업 (Supabase 자동 + 수동)
- [ ] 최종 결과 내보내기 (JSON/XLSX)
- [ ] 발표 및 시상

### 트러블슈팅 가이드

**문제: 심사위원 화면이 로드 안 됨**
```
원인: 네트워크 연결 끊김
해결:
1. 새로고침 (F5)
2. 캐시 삭제 (Ctrl+Shift+Delete)
3. 다른 브라우저 시도 (Chrome → Firefox)
4. 노트북 재부팅
```

**문제: 평가 저장 후 관리자 대시보드에 반영 안 됨**
```
원인: Realtime 연결 끊김 또는 동기화 지연
해결:
1. 대시보드 페이지 새로고침 (F5)
2. 2-3초 대기 (Realtime 딜레이)
3. 다른 심사위원이 평가 입력해보기 (트리거)
4. Supabase 대시보드에서 Scores 테이블 확인
```

**문제: 같은 팀을 2명이 동시에 평가하면?**
```
해결: UPSERT 패턴으로 자동 병합
- 심사위원 A가 팀1 평가: 창의성 30, 기술력 40 저장
- 심사위원 B가 팀1 평가: 창의성 28, 완성도 20 저장
- 결과: 둘의 평가 모두 DB에 저장됨 (중복 아님, 각자의 평가)
```

**문제: 점수 수정 필요**
```
방법 1: 심사위원이 다시 평가 입력 (수정 저장)
방법 2: 관리자가 /admin/edit-scores 페이지에서 직접 수정
```

**문제: Vercel 배포 실패**
```
확인사항:
1. GitHub 푸시 성공했나?
2. 환경변수 설정됐나? (Settings → Environment Variables)
3. npm install / npm run build 로컬에서 성공하나?
4. Vercel 로그에서 에러 확인
```

### 행사 후 데이터 관리

**데이터 백업**
```bash
Supabase에서 모든 데이터 내보내기:
1. Supabase Dashboard → SQL Editor
2. 다음 쿼리 실행:
   SELECT * FROM scores;
   SELECT * FROM teams;
   SELECT * FROM evaluation_items;
3. CSV로 다운로드
```

**최종 결과 보고서**
```
- 순위판 스크린샷 (또는 비디오)
- 결과 엑셀 (각 팀별 점수)
- 참가팀 연락처
- 시상 내역
```

---

## 📊 1️⃣3️⃣ 데이터 모델 (최종)

### Teams 테이블
```sql
CREATE TABLE teams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### EvaluationItems 테이블
```sql
CREATE TABLE evaluation_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  max_score INTEGER NOT NULL CHECK (max_score > 0 AND max_score <= 100),
  order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Scores 테이블
```sql
CREATE TABLE scores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  evaluator_id VARCHAR(255) NOT NULL,
  team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  evaluation_item_id UUID NOT NULL REFERENCES evaluation_items(id) ON DELETE CASCADE,
  score INTEGER NOT NULL CHECK (score >= 0),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(evaluator_id, team_id, evaluation_item_id)
);

CREATE INDEX idx_scores_team ON scores(team_id);
CREATE INDEX idx_scores_evaluator ON scores(evaluator_id);
```

### Rankings (뷰)
```sql
CREATE VIEW rankings AS
SELECT
  t.id as team_id,
  t.name as team_name,
  AVG(s.score) as average_score,
  COUNT(DISTINCT s.evaluator_id) as evaluator_count,
  RANK() OVER (ORDER BY AVG(s.score) DESC) as rank
FROM teams t
LEFT JOIN scores s ON t.id = s.team_id
GROUP BY t.id, t.name
ORDER BY average_score DESC;
```

---

## 📅 1️⃣4️⃣ 개발 일정 (최종)

| 주차 | 기간 | 내용 | 시간 |
|------|------|------|------|
| **1주** | 3-4일 | DB 스키마 설계, Next.js 초기 설정, API 기초 | 26h |
| **2주** | 5-7일 | 관리자 대시보드 + 평가 입력 화면 | 26h |
| **3주** | 5-7일 | Realtime 구현, 결과 내보내기, 테스트, 배포 | 26h |

**총 소요 기간**: ~3주 (추정 320시간 중 Claude Code + 최적화로 78시간으로 단축)

---

## 🎯 1️⃣5️⃣ 다음 단계

1. **이 SPEC 최종 검증** - Day-1 액션 전 확인
2. **DB 스키마 생성** - Supabase에서 테이블 생성
3. **개발 시작** - 1주차: 설계 + 기초 구축
4. **주간 진도 체크** - 매주 금요일 목표 달성 확인

---

## 📝 변경 이력

**2026-06-24 최종 상세 작성:**
- ✅ API 엔드포인트 명확화 (요청/응답 스키마 상세)
- ✅ UI 화면 설계 구체화 (관리자, 심사위원, 순위판)
- ✅ Realtime 구현 범위 확대 (순위판 + 항목 동기화)
- ✅ 에러 & 엣지 케이스 처리 추가 (동시성, 입력 검증, 필수 데이터)
- ✅ 배포 & 운영 가이드 추가 (환경변수, 배포, 행사당일, 트러블슈팅)
- ✅ DB 스키마 SQL 코드 포함
- ✅ 개발 일정 3주로 확정

---

**이제 이 SPEC으로 Day-1 액션을 시작하면 됩니다!** 🚀
