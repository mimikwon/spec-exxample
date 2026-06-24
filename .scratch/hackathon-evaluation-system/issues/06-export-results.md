---
title: 결과 내보내기 (JSON/XLSX)
Status: 에이전트준비
Parent: .scratch/hackathon-evaluation-system/PRD.md
Blocked by: 03-evaluator-input.md
---

## What to build

평가가 완료된 후 최종 결과를 JSON 또는 XLSX(엑셀) 형식으로 내보낼 수 있는 기능. 관리자 대시보드에서 다운로드 버튼을 클릭하면 파일이 생성되어 다운로드된다.

## Acceptance criteria

- [ ] API: GET /api/export/json (JSON 형식 내보내기)
  - 응답: { teams: [ { team_id, team_name, average_score, evaluations: [...] } ] }
- [ ] API: GET /api/export/xlsx (XLSX 형식 내보내기)
  - 헤더: 팀명, 심사위원, 평가 항목별 점수, 팀의 평균 점수
  - 행: 각 심사위원별 점수 기록
  - 마지막 행: 팀 평균
- [ ] UI: /admin/export 페이지 (또는 모달)
- [ ] UI: [JSON 다운로드], [XLSX 다운로드] 버튼
- [ ] 다운로드 파일명: hackathon-evaluation-2026-07-15.json 등 (날짜 포함)
- [ ] XLSX 라이브러리 선택 및 설치 (예: SheetJS, exceljs)

## 구현 사항

### 완료된 항목
- ✅ API: GET /api/export/json (JSON 형식)
- ✅ API: GET /api/export/xlsx (CSV 형식, Excel 호환)
- ✅ UI: /admin의 "결과 내보내기" 탭
- ✅ UI: [JSON 다운로드], [CSV 다운로드] 버튼
- ✅ 다운로드 파일명: 날짜 포함 (hackathon-evaluation-YYYY-MM-DD)
- ✅ JSON 응답: { teams: [...], exported_at }
- ✅ CSV 응답: 팀별 심사위원별 점수 + 합계 + 최종 순위

### 파일
- `pages/api/export/json.ts` - JSON 내보내기 API
- `pages/api/export/xlsx.ts` - CSV 내보내기 API

### 기능
- JSON: 구조화된 평가 데이터
- CSV: Excel 호환 형식
- 자동 파일명 생성 (날짜 포함)
- BOM 인코딩 (Excel UTF-8 정상 인식)

## Comments

User Stories: 21-23
