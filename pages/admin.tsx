import React, { useState, useEffect, useCallback } from "react";
import type { EvaluationItem } from "@/lib/types";
import { useRealtimeSubscription } from "@/lib/hooks/useRealtime";
import { apiGet, apiPost, apiPut, apiDelete } from "@/lib/api";

interface DashboardData {
  teams_summary: Array<{
    team_id: string;
    team_name: string;
    average_score: number;
    evaluator_count: number;
    rank: number;
  }>;
  evaluator_progress: Array<{
    evaluator_id: string;
    evaluator_name: string;
    completed_teams: string[];
    remaining_teams: string[];
  }>;
  item_statistics: Array<{
    evaluation_item_id: string;
    item_name: string;
    average_score: number;
    max_score: number;
    highest_score: number;
    lowest_score: number;
  }>;
  total_teams: number;
  total_evaluators: number;
  last_updated: string;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"items" | "dashboard" | "export">("items");
  const [items, setItems] = useState<EvaluationItem[]>([]);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", max_score: 10 });
  const [totalScore, setTotalScore] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Realtime subscriptions
  const handleRealtimeUpdate = useCallback(() => {
    if (activeTab === "items") {
      fetchItems();
    } else if (activeTab === "dashboard") {
      fetchDashboard();
    }
  }, [activeTab]);

  useRealtimeSubscription(["evaluation_items", "scores"], handleRealtimeUpdate);

  useEffect(() => {
    if (activeTab === "items") {
      fetchItems();
    } else if (activeTab === "dashboard") {
      fetchDashboard();
    }
  }, [activeTab]);

  const fetchItems = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiGet("/api/evaluation-items");
      setItems(data.items || []);
      setTotalScore(data.total_score || 0);
    } catch (err) {
      const message = err instanceof Error ? err.message : "평가 항목을 불러오는데 실패했습니다.";
      setError(message);
      console.error("Failed to fetch items:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiGet("/api/admin/dashboard");
      setDashboardData(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "대시보드를 불러오는데 실패했습니다.";
      setError(message);
      console.error("Failed to fetch dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || formData.max_score < 1 || formData.max_score > 100) {
      setError("항목명과 배점(1-100)을 올바르게 입력하세요.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId
        ? `/api/evaluation-items?id=${editingId}`
        : "/api/evaluation-items";

      const data = await (method === "PUT" ? apiPut : apiPost)(url, formData);

      if (data.error) {
        setError(data.message || "요청을 처리할 수 없습니다.");
        return;
      }

      await fetchItems();
      setShowModal(false);
      setEditingId(null);
      setFormData({ name: "", max_score: 10 });
    } catch (err) {
      const message = err instanceof Error ? err.message : "요청을 처리할 수 없습니다.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: EvaluationItem) => {
    setEditingId(item.id);
    setFormData({ name: item.name, max_score: item.max_score });
    setShowModal(true);
    setError(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("정말 삭제하시겠습니까?")) return;

    setLoading(true);
    setError(null);
    try {
      await apiDelete(`/api/evaluation-items?id=${id}`);
      await fetchItems();
    } catch (err) {
      const message = err instanceof Error ? err.message : "삭제에 실패했습니다.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = () => {
    setEditingId(null);
    setFormData({ name: "", max_score: 10 });
    setShowModal(true);
    setError(null);
  };

  const handleExport = async (format: "json" | "csv") => {
    try {
      const url = `/api/export/${format}`;
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = `hackathon-evaluation-${new Date().toISOString().split("T")[0]}.${format === "json" ? "json" : "csv"}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(downloadUrl);
      document.body.removeChild(a);
    } catch (err) {
      const message = err instanceof Error ? err.message : "내보내기에 실패했습니다.";
      setError(message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">관리자 대시보드</h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="bg-white rounded-lg shadow">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab("items")}
              className={`flex-1 px-4 py-3 text-center font-medium transition ${
                activeTab === "items"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              📋 평가 항목 관리
            </button>
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex-1 px-4 py-3 text-center font-medium transition ${
                activeTab === "dashboard"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              📊 평가 현황
            </button>
            <button
              onClick={() => setActiveTab("export")}
              className={`flex-1 px-4 py-3 text-center font-medium transition ${
                activeTab === "export"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              💾 결과 내보내기
            </button>
          </div>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">⚠️ {error}</p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tab 1: Items Management */}
        {activeTab === "items" && (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">평가 항목 관리</h2>
              <button
                onClick={handleOpenModal}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                + 새 항목 추가
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((item) => (
                <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition">
                  <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                  <p className="text-gray-600 mt-2">배점: {item.max_score}점</p>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => handleEdit(item)}
                      disabled={loading}
                      className="flex-1 px-3 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 disabled:opacity-50"
                    >
                      수정
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      disabled={loading}
                      className="flex-1 px-3 py-2 bg-red-500 text-white text-sm rounded hover:bg-red-600 disabled:opacity-50"
                    >
                      삭제
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-lg font-semibold text-blue-900">
                총 배점: {totalScore}점 / 100점
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Dashboard */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {dashboardData ? (
              <>
                {/* Teams Summary */}
                <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">팀별 현황</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 px-4 font-semibold">순위</th>
                          <th className="text-left py-2 px-4 font-semibold">팀명</th>
                          <th className="text-center py-2 px-4 font-semibold">평균 점수</th>
                          <th className="text-center py-2 px-4 font-semibold">평가자 수</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dashboardData.teams_summary.map((team) => (
                          <tr key={team.team_id} className="border-b hover:bg-gray-50">
                            <td className="py-3 px-4 font-bold text-lg">{team.rank}</td>
                            <td className="py-3 px-4">{team.team_name}</td>
                            <td className="py-3 px-4 text-center font-semibold text-blue-600">
                              {team.average_score.toFixed(1)}점
                            </td>
                            <td className="py-3 px-4 text-center">{team.evaluator_count}명</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Evaluator Progress */}
                <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">심사위원 진행도</h2>
                  <div className="space-y-4">
                    {dashboardData.evaluator_progress.map((evaluator) => {
                      const progress = (evaluator.completed_teams.length / (dashboardData.total_teams || 1)) * 100;
                      return (
                        <div key={evaluator.evaluator_id}>
                          <div className="flex justify-between mb-2">
                            <span className="font-medium text-gray-900">{evaluator.evaluator_name}</span>
                            <span className="text-sm text-gray-600">
                              {evaluator.completed_teams.length}/{dashboardData.total_teams}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Item Statistics */}
                <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">항목별 통계</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dashboardData.item_statistics.map((item) => (
                      <div key={item.evaluation_item_id} className="border border-gray-200 rounded-lg p-4">
                        <h3 className="font-semibold text-gray-900">{item.item_name}</h3>
                        <div className="mt-3 space-y-2 text-sm">
                          <p className="text-gray-600">
                            평균: <span className="font-bold text-blue-600">{item.average_score.toFixed(1)}</span>점
                          </p>
                          <p className="text-gray-600">
                            최고: <span className="font-bold text-green-600">{item.highest_score}</span>점
                          </p>
                          <p className="text-gray-600">
                            최저: <span className="font-bold text-orange-600">{item.lowest_score}</span>점
                          </p>
                          <p className="text-gray-600">
                            배점: <span className="font-bold">{item.max_score}</span>점
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-blue-50 rounded-lg text-sm text-blue-800">
                  🔄 마지막 갱신: {new Date(dashboardData.last_updated).toLocaleTimeString('ko-KR')}
                </div>
              </>
            ) : (
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <p className="text-gray-600">
                  {loading ? "대시보드를 로드 중입니다..." : "데이터가 없습니다."}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Export */}
        {activeTab === "export" && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">결과 내보내기</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={() => handleExport("json")}
                disabled={loading}
                className="p-6 border-2 border-blue-300 rounded-lg hover:bg-blue-50 disabled:opacity-50 transition text-center"
              >
                <p className="text-4xl mb-3">📄</p>
                <h3 className="text-lg font-semibold text-gray-900">JSON 내보내기</h3>
                <p className="text-sm text-gray-600 mt-2">구조화된 JSON 형식으로 다운로드</p>
                <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  다운로드
                </button>
              </button>

              <button
                onClick={() => handleExport("csv")}
                disabled={loading}
                className="p-6 border-2 border-green-300 rounded-lg hover:bg-green-50 disabled:opacity-50 transition text-center"
              >
                <p className="text-4xl mb-3">📊</p>
                <h3 className="text-lg font-semibold text-gray-900">CSV 내보내기</h3>
                <p className="text-sm text-gray-600 mt-2">Excel 호환 CSV 형식으로 다운로드</p>
                <button className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                  다운로드
                </button>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">
              {editingId ? "항목 수정" : "새 항목 추가"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  항목명
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="예: 창의성"
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  배점 (1-100)
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={formData.max_score}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      max_score: parseInt(e.target.value) || 10,
                    })
                  }
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={loading}
                />
              </div>
              <div className="flex gap-2 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? "처리 중..." : "저장"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-900 rounded-lg hover:bg-gray-400 disabled:opacity-50"
                >
                  취소
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
