import React from "react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900">해커톤 평가 시스템</h1>
          <p className="text-gray-600 mt-2">웹 기반 해커톤 평가 관리 시스템</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Link href="/admin">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition cursor-pointer">
              <h2 className="text-2xl font-bold text-blue-600 mb-3">👨‍💼 관리자 대시보드</h2>
              <p className="text-gray-600">
                평가 항목을 관리하고 실시간으로 평가 현황을 확인합니다.
              </p>
              <div className="mt-4 text-blue-600 font-semibold">바로가기 →</div>
            </div>
          </Link>

          <Link href="/evaluate">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition cursor-pointer">
              <h2 className="text-2xl font-bold text-green-600 mb-3">✍️ 심사위원 평가</h2>
              <p className="text-gray-600">
                팀을 선택하고 각 항목별로 점수를 입력합니다.
              </p>
              <div className="mt-4 text-green-600 font-semibold">바로가기 →</div>
            </div>
          </Link>
        </div>

        {/* Info Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">📌 시스템 안내</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* For Admins */}
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">관리자용</h3>
              <ul className="text-gray-600 space-y-2">
                <li>✓ 평가 항목 추가/수정/삭제</li>
                <li>✓ 실시간 평가 현황 조회</li>
                <li>✓ 팀별 평균 점수 확인</li>
                <li>✓ 심사위원 진행도 추적</li>
              </ul>
            </div>

            {/* For Evaluators */}
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">심사위원용</h3>
              <ul className="text-gray-600 space-y-2">
                <li>✓ 팀 선택 후 점수 입력</li>
                <li>✓ 실시간 합계 확인</li>
                <li>✓ 평가 저장 및 수정</li>
                <li>✓ 자동 점수 범위 조정</li>
              </ul>
            </div>
          </div>
        </div>

        {/* API Info */}
        <div className="mt-8 bg-gray-50 rounded-lg shadow p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">🔌 API 엔드포인트</h2>
          <div className="space-y-2 text-sm font-mono text-gray-600">
            <div>GET <span className="text-blue-600">/api/health</span> - 헬스 체크</div>
            <div>GET <span className="text-blue-600">/api/evaluation-items</span> - 평가 항목 조회</div>
            <div>POST <span className="text-blue-600">/api/evaluation-items</span> - 평가 항목 추가</div>
            <div>PUT <span className="text-blue-600">/api/evaluation-items/:id</span> - 평가 항목 수정</div>
            <div>DELETE <span className="text-blue-600">/api/evaluation-items/:id</span> - 평가 항목 삭제</div>
            <div>POST <span className="text-blue-600">/api/scores</span> - 평가 저장</div>
          </div>
        </div>
      </div>
    </div>
  );
}
