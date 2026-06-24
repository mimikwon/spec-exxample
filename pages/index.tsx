import React from "react";

export default function Home() {
  return (
    <main>
      <h1>해커톤 평가 시스템</h1>
      <p>API 서버가 정상 작동 중입니다.</p>

      <section>
        <h2>사용 가능한 페이지</h2>
        <ul>
          <li><a href="/admin">관리자 대시보드 (준비 중)</a></li>
          <li><a href="/evaluate">심사위원 평가 (준비 중)</a></li>
        </ul>
      </section>

      <section>
        <h2>API 엔드포인트</h2>
        <ul>
          <li>GET /api/health - 헬스 체크</li>
          <li>GET /api/evaluation-items - 평가 항목 조회</li>
          <li>POST /api/evaluation-items - 평가 항목 추가</li>
          <li>PUT /api/evaluation-items/:id - 평가 항목 수정</li>
          <li>DELETE /api/evaluation-items/:id - 평가 항목 삭제</li>
          <li>POST /api/scores - 평가 저장</li>
        </ul>
      </section>
    </main>
  );
}
