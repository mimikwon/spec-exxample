# 해커톤 평가 시스템 MVP - 기술 스택 조사 리포트

**작성일**: 2026-06-24  
**대상**: Next.js 16, React 19, TypeScript, Tailwind CSS, Supabase, Vercel  
**상태**: 최신 기술문서 기반 조사 완료

---

## 📋 요약

| 기술 | 현재 버전 | 최신 버전 | 상태 | 주요 특징 |
|------|---------|---------|------|---------|
| **Next.js** | 16 | v16.2.9 | ✅ 최신 | API Routes, App Router, WebSocket 지원 |
| **React** | 19 | 19.x | ✅ 최신 | useActionState, useOptimistic, Form Actions |
| **TypeScript** | Latest | 5.x+ | ✅ 권장 | 타입 안전성 강화 |
| **Tailwind CSS** | Latest | 4.x | ✅ 최신 | Utility-first CSS 프레임워크 |
| **Supabase** | Latest | v1.26.04 | ✅ 최신 | PostgreSQL + Realtime WebSocket |
| **Vercel** | - | 2026 | ✅ 최신 | Next.js 최적화된 배포 플랫폼 |

---

## 🔧 각 기술의 최신 기능 상세

### 1️⃣ Next.js 16 (최신: v16.2.9)

**주요 개선사항:**
- ✅ **API Routes** - `/api/*` 패턴으로 풀스택 구현
- ✅ **WebSocket 지원** - 실시간 기능 구현 가능
- ✅ **App Router** - 파일 기반 라우팅
- ✅ **Server Components** - 백엔드 로직을 직접 컴포넌트에서 실행

**MVP에서 활용:**

```typescript
// API Route 예시
export async function POST(req: Request) {
  const data = await req.json()
  // Supabase에 저장
  return NextResponse.json({ success: true })
}

// WebSocket 업그레이드 처리
server.on('upgrade', async (req, socket, head) => {
  await upgradeHandler(req, socket, head)
})
```

**주요 API 엔드포인트:**
- `GET /api/evaluation-items` - 평가 항목 조회
- `POST /api/evaluation-items` - 평가 항목 추가
- `POST /api/scores` - 점수 저장
- `GET /api/rankings` - 실시간 순위 조회

**참고자료:**
- 공식 문서: `/vercel/next.js` (5,979개 코드 샘플)
- Benchmark Score: 82.27/100
- 최신 버전: v16.2.9

---

### 2️⃣ React 19 (최신 버전)

**React 19의 핵심 신기능:**

#### 📌 `useActionState` Hook
폼 제출 상태 관리 (펜딩, 에러 처리)

```javascript
const [error, submitAction, isPending] = useActionState(
  async (previousState, formData) => {
    const result = await updateName(formData.get("name"))
    if (result.error) return result.error
    redirect("/success")
  },
  null
)
```

#### 📌 Form Actions
간단한 폼 처리 (자동 서버 함수 호출)

```javascript
<form action={submitAction}>
  <input type="text" name="name" />
  <button disabled={isPending}>Update</button>
  {error && <p>{error}</p>}
</form>
```

#### 📌 `useOptimistic` Hook
서버 응답을 기다리지 않고 즉시 UI 업데이트

```javascript
const [optimisticState, setOptimistic] = useOptimistic(value, reducer)
```

#### 📌 `useFormStatus` Hook
폼 제출 상태를 자식 컴포넌트에서도 접근 가능

```javascript
function Button() {
  const { pending } = useFormStatus()
  return <button disabled={pending}>Submit</button>
}
```

**MVP에서 활용:**
- 심사위원 평가 폼: `useActionState` + Form Actions
- 실시간 순위판 업데이트: `useOptimistic`
- 저장 중 UI 피드백: `useFormStatus`

**참고자료:**
- 공식 문서: `/reactjs/react.dev` (7,190개 코드 샘플)
- Benchmark Score: 89.4/100
- DOM Hooks: `useFormStatus`, `useTransition`
- 상태 Hooks: `useState`, `useReducer`, `useActionState`

---

### 3️⃣ Supabase Realtime (최신: v1.26.04)

**WebSocket 기반 실시간 동기화:**

#### 📌 데이터베이스 변경 감지
```javascript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(url, key)
await supabase.realtime.setAuth()

// Scores 테이블 변경 감지
const changes = supabase
  .channel('scores')
  .on('postgres_changes', {
    event: '*',
    schema: 'public',
    table: 'scores'
  }, (payload) => {
    console.log('New change:', payload)
    // 순위판 자동 업데이트
  })
  .subscribe()
```

#### 📌 Broadcast 메시지
```javascript
// 평가 항목 변경 브로드캐스트
const channel = supabase.channel('evaluation-items')
await channel.subscribe()

await channel.broadcast({
  event: 'item_updated',
  payload: { item_id, name, max_score }
})
```

#### 📌 WebSocket 연결 설정
```bash
wss://<PROJECT_REF>.supabase.co/realtime/v1/websocket?apikey=<API_KEY>
```

**MVP 실시간 구현:**

1. **순위판 업데이트** (2-3초 내)
   - 심사위원이 평가 저장 → Scores 테이블 변경
   - Realtime이 감지 → 순위판에 자동 반영

2. **평가 항목 동기화**
   - 관리자가 항목 추가/수정/삭제
   - 모든 심사위원 화면에 즉시 반영

**참고자료:**
- Supabase 공식 문서: `/websites/supabase` (126,423개 코드 샘플)
- Supabase Realtime: `/supabase/realtime` (254개 샘플)
- Benchmark Score: 81.07/100
- 최신 버전: v1.26.04

---

### 4️⃣ TypeScript (최신: 5.x+)

**MVP에서 필수 타입 정의:**

```typescript
// 평가 항목
interface EvaluationItem {
  id: string
  name: string
  max_score: number
  order: number
  created_at: string
  updated_at: string
}

// 점수 데이터
interface Score {
  id: string
  evaluator_id: string
  team_id: string
  evaluation_item_id: string
  score: number
  created_at: string
  updated_at: string
}

// 팀 정보
interface Team {
  id: string
  name: string
  created_at: string
}

// API 응답
interface RankingResponse {
  rankings: {
    rank: number
    team_id: string
    team_name: string
    average_score: number
    evaluator_count: number
    last_updated: string
  }[]
  total_teams: number
  total_evaluators: number
  last_refresh: string
}

// 점수 저장 요청
interface SaveScoresRequest {
  team_id: string
  evaluator_id: string
  scores: {
    evaluation_item_id: string
    score: number
  }[]
}
```

**권장사항:**
- `strict: true` 모드 활성화
- 런타임 검증을 위해 Zod/io-ts 추가 고려
- API 응답 타입 자동 생성 (openapi-generator)

---

### 5️⃣ Tailwind CSS (최신: 4.x)

**심사위원 UI 레이아웃:**

```html
<!-- 카드 형식 평가 항목 (관리자) -->
<div class="grid grid-cols-2 gap-4 p-6">
  <div class="p-4 border rounded-lg hover:shadow-lg transition-shadow">
    <h3 class="font-bold text-lg text-gray-900">창의성</h3>
    <p class="text-gray-600 text-sm">배점: 30점</p>
    <div class="flex gap-2 mt-3">
      <button class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
        수정
      </button>
      <button class="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">
        삭제
      </button>
    </div>
  </div>
</div>

<!-- 점수 입력 폼 (심사위원) -->
<div class="space-y-4 p-6 max-w-md mx-auto">
  <div>
    <label class="block text-sm font-medium text-gray-700">평가 대상 팀</label>
    <select class="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
      <option>팀 선택</option>
    </select>
  </div>

  <div class="space-y-3">
    <div class="flex items-center justify-between">
      <label class="text-sm font-medium">창의성</label>
      <input
        type="number"
        min="0"
        max="30"
        class="w-16 px-2 py-1 border rounded-lg focus:ring-2 focus:ring-blue-500"
      />
      <span class="text-sm text-gray-600">/ 30점</span>
    </div>
  </div>

  <div class="p-3 bg-blue-50 rounded-lg">
    <p class="text-sm text-gray-600">총점: <span class="font-bold text-lg">100 / 100점</span></p>
  </div>

  <button class="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
    저장하기
  </button>
</div>

<!-- 실시간 순위판 (대화면) -->
<div class="min-h-screen bg-gradient-to-b from-blue-50 to-gray-50 p-8">
  <h1 class="text-4xl font-bold text-center mb-12">🏆 실시간 순위</h1>
  
  <div class="max-w-2xl mx-auto space-y-3">
    <div class="flex justify-between items-center p-4 bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
      <div class="flex items-center gap-4">
        <span class="text-2xl font-bold text-gray-400">1</span>
        <span class="text-xl font-semibold">팀A</span>
      </div>
      <span class="text-3xl font-bold text-blue-600">88.5점</span>
    </div>

    <div class="flex justify-between items-center p-4 bg-white rounded-lg shadow">
      <div class="flex items-center gap-4">
        <span class="text-2xl font-bold text-gray-400">2</span>
        <span class="text-xl font-semibold">팀B</span>
      </div>
      <span class="text-3xl font-bold text-gray-600">85.2점</span>
    </div>
  </div>
</div>
```

**Tailwind 4.x 주요 개선:**
- CSS 변수 기반 커스터마이징
- 더 작은 번들 크기
- 향상된 성능

---

### 6️⃣ PostgreSQL (Supabase 통합)

**필수 테이블 및 스키마:**

```sql
-- Teams 테이블
CREATE TABLE teams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- EvaluationItems 테이블
CREATE TABLE evaluation_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  max_score INTEGER NOT NULL CHECK (max_score > 0 AND max_score <= 100),
  order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Scores 테이블 (UPSERT 패턴 지원)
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

-- 인덱스 추가 (성능 최적화)
CREATE INDEX idx_scores_team ON scores(team_id);
CREATE INDEX idx_scores_evaluator ON scores(evaluator_id);
CREATE INDEX idx_scores_updated_at ON scores(updated_at DESC);

-- Rankings 뷰 (자동 집계)
CREATE VIEW rankings AS
SELECT
  t.id as team_id,
  t.name as team_name,
  AVG(s.score) as average_score,
  COUNT(DISTINCT s.evaluator_id) as evaluator_count,
  MAX(s.updated_at) as last_updated,
  RANK() OVER (ORDER BY AVG(s.score) DESC) as rank
FROM teams t
LEFT JOIN scores s ON t.id = s.team_id
GROUP BY t.id, t.name
ORDER BY average_score DESC;
```

**동시성 처리 (UPSERT):**

```sql
INSERT INTO scores (evaluator_id, team_id, evaluation_item_id, score, created_at, updated_at)
VALUES (?, ?, ?, ?, NOW(), NOW())
ON CONFLICT (evaluator_id, team_id, evaluation_item_id) 
DO UPDATE SET score = EXCLUDED.score, updated_at = NOW()
```

---

### 7️⃣ Vercel (배포 플랫폼)

**배포 특징:**
- ✅ Next.js 최적화 호스팅
- ✅ Automatic CI/CD (GitHub 연동)
- ✅ 환경변수 관리 UI
- ✅ 0 Config - .env.local 자동 감지
- ✅ Preview deployments (PR별)
- ✅ Edge 함수 지원 (선택사항)

**배포 절차:**

1. **GitHub에 푸시**
   ```bash
   git add .
   git commit -m "Initial commit: 해커톤 평가 시스템 MVP"
   git push origin main
   ```

2. **Vercel Dashboard에서 프로젝트 생성**
   - https://vercel.com 접속
   - "Add New" → "Project"
   - GitHub 계정 연동, 프로젝트 선택

3. **환경변수 설정**
   ```bash
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
   SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...

   # 앱 설정
   NEXT_PUBLIC_APP_NAME=해커톤평가시스템
   NEXT_PUBLIC_REALTIME_DELAY_MS=2000
   NEXT_PUBLIC_MAX_EVALUATORS=10
   NEXT_PUBLIC_MAX_TEAMS=10

   NODE_ENV=production
   ```

4. **Deploy 버튼 클릭**
   - 배포 URL: `https://<project-name>.vercel.app`

**배포 후 확인:**
- Preview URL로 기능 테스트
- Production으로 승격

---

## 📊 기술 선택 근거 평가

| 기술 | 채택 이유 | 리스크 | 대안 |
|------|---------|--------|-----|
| **Next.js 16** | 풀스택 통합 + API Routes | 버전 업그레이드 필요 | Express.js |
| **React 19** | 폼 처리 개선 + useOptimistic | 신규 버전 안정화 | Vue 3 |
| **Supabase** | PostgreSQL + Realtime 통합 | 벤더 락인 | Firebase |
| **Tailwind** | 빠른 UI 개발 + 유지보수 | 커스터마이징 제한 | Material UI |
| **Vercel** | Next.js 최적화 + 무료 호스팅 | 빌드 시간 제한 | AWS Amplify |

---

## 🚀 구현 시 주의사항

### ⚠️ Realtime 지연 (2-3초)
**원인:**
- WebSocket 브로드캐스트 지연
- 데이터베이스 인덱싱 시간
- 네트워크 전파 지연

**최적화 전략:**
```typescript
// last_updated로 중복 업데이트 방지
const lastUpdate = useRef<number>(0)
const handleRealtimeUpdate = (payload) => {
  const now = Date.now()
  if (now - lastUpdate.current < 2000) return
  
  lastUpdate.current = now
  updateRankings(payload)
}
```

### ⚠️ 동시성 처리 (UPSERT 패턴)
```sql
-- 같은 심사위원이 같은 팀을 여러 번 평가할 때
INSERT INTO scores (...)
ON CONFLICT (evaluator_id, team_id, evaluation_item_id)
DO UPDATE SET score = EXCLUDED.score
```

### ⚠️ React 19 폼 검증
```typescript
// 클라이언트: HTML5 validation
<input min="0" max="30" type="number" />

// 서버: Zod로 재검증
import { z } from 'zod'

const scoreSchema = z.object({
  evaluator_id: z.string().uuid(),
  team_id: z.string().uuid(),
  scores: z.array(z.object({
    evaluation_item_id: z.string().uuid(),
    score: z.number().min(0)
  }))
})
```

### ⚠️ 브라우저 호환성
- WebSocket 지원 확인 (IE11 미지원)
- 폴백: Long Polling (선택사항)
- 타겟 브라우저: Chrome 90+, Safari 14+, Firefox 88+

---

## 📈 성능 최적화 팁

### 🔹 번들 크기 최적화
```typescript
// Dynamic Import로 코드 분할
const AdminDashboard = dynamic(() => import('./AdminDashboard'), {
  loading: () => <p>로딩 중...</p>
})
```

### 🔹 이미지 최적화
```typescript
import Image from 'next/image'

<Image
  src="/teams/team-a.png"
  alt="Team A"
  width={200}
  height={200}
  loading="lazy"
/>
```

### 🔹 캐싱 전략
```typescript
// ISR (Incremental Static Regeneration)
export const revalidate = 10 // 10초마다 재생성

// API 응답 캐싱
res.setHeader('Cache-Control', 'public, max-age=10')
```

---

## 📝 최신 문서 출처 요약

| 기술 | 문서 출처 | 코드 샘플 | Source Reputation | Benchmark |
|------|---------|---------|-----------------|-----------|
| Next.js | `/vercel/next.js` | 5,979개 | High | 82.27/100 |
| React | `/reactjs/react.dev` | 7,190개 | High | 89.4/100 |
| Supabase | `/websites/supabase` | 126,423개 | High | 81.07/100 |
| TypeScript | 공식 docs | - | High | - |
| Tailwind | 공식 docs | - | High | - |

---

## ✅ 구현 체크리스트

### Phase 1: 초기 설정 (1-2일)
- [ ] Supabase 프로젝트 생성 및 테이블 설계
- [ ] Next.js 프로젝트 초기화
- [ ] TypeScript 설정 (strict mode)
- [ ] Tailwind CSS 설정
- [ ] 환경변수 설정

### Phase 2: 백엔드 개발 (3-4일)
- [ ] API Routes 구현 (/api/evaluation-items, /api/scores, /api/rankings)
- [ ] Supabase 쿼리 최적화
- [ ] 입력 검증 (Zod)
- [ ] 에러 처리

### Phase 3: 프론트엔드 개발 (3-4일)
- [ ] 관리자 대시보드 UI
- [ ] 심사위원 평가 폼
- [ ] 실시간 순위판
- [ ] Realtime 구독 설정

### Phase 4: 테스트 & 배포 (2-3일)
- [ ] 단위 테스트 작성
- [ ] Realtime 동시성 테스트
- [ ] Vercel 배포
- [ ] 운영 가이드 작성

---

## 🎯 성공 기준

- ✅ 10명 심사위원 동시 평가 가능
- ✅ 점수 실시간 순위 반영 (2-3초 내)
- ✅ 평가 항목 변경 → 모든 화면 즉시 반영
- ✅ 최종 결과 JSON/XLSX 내보내기
- ✅ 대화면 순위판 안정적 운영

---

**참고:** 이 리포트는 2026-06-24 현재 최신 기술문서를 기반으로 작성되었습니다.
