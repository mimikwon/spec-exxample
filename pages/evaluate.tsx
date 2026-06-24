import React, { useState, useEffect, useCallback } from "react";
import type { EvaluationItem } from "@/lib/types";
import { useRealtimeSubscription } from "@/lib/hooks/useRealtime";
import { apiGet, apiPost, saveOfflineRequest, syncOfflineRequests, listenForOnlineStatusChange } from "@/lib/api";

interface ScoreInput {
  evaluation_item_id: string;
  score: number;
}

export default function EvaluatorPage() {
  const [items, setItems] = useState<EvaluationItem[]>([]);
  const [teams, setTeams] = useState<Array<{ id: string; name: string }>>([]);
  const [selectedTeamId, setSelectedTeamId] = useState("");
  const [scores, setScores] = useState<Map<string, number>>(new Map());
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [evaluatorId, setEvaluatorId] = useState("");
  const [isOnline, setIsOnline] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryAttempt, setRetryAttempt] = useState(0);
  const [pendingSync, setPendingSync] = useState(false);

  // Realtime subscription for evaluation items
  const handleRealtimeUpdate = useCallback(() => {
    fetchItems();
  }, []);

  useRealtimeSubscription(["evaluation_items"], handleRealtimeUpdate);

  useEffect(() => {
    // Generate or retrieve evaluator ID
    const id = localStorage.getItem("evaluator_id") || generateId();
    localStorage.setItem("evaluator_id", id);
    setEvaluatorId(id);

    fetchData();

    // Listen for online status
    const unsubscribe = listenForOnlineStatusChange(
      () => {
        setIsOnline(true);
        handleOnline();
      },
      () => {
        setIsOnline(false);
        setError("네트워크 연결이 끊어졌습니다. 이전 데이터는 로컬에 저장됩니다.");
      }
    );

    return unsubscribe;
  }, []);

  const generateId = () => {
    return `evaluator_${Date.now()}`;
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      await fetchItems();
      await fetchTeams();
    } catch (err) {
      console.error("Failed to fetch data:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchItems = async () => {
    try {
      const data = await apiGet("/api/evaluation-items", {
        retries: 3,
        onRetry: (attempt) => {
          setRetryAttempt(attempt);
        },
      });

      if (!data.error) {
        setItems(data.items || []);
        const scoreMap = new Map<string, number>();
        (data.items || []).forEach((item: EvaluationItem) => {
          scoreMap.set(item.id, 0);
        });
        setScores(scoreMap);
        setError(null);
        setRetryAttempt(0);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "평가 항목을 불러오는데 실패했습니다.";
      setError(message);
      console.error("Failed to fetch items:", err);
    }
  };

  const fetchTeams = async () => {
    try {
      const data = await apiGet("/api/evaluation-items");
      // TODO: Fetch from dedicated teams API once available
      // For now, generate dummy teams
      setTeams([
        { id: "team_001", name: "팀A" },
        { id: "team_002", name: "팀B" },
        { id: "team_003", name: "팀C" },
        { id: "team_004", name: "팀D" },
        { id: "team_005", name: "팀E" },
      ]);
    } catch (err) {
      console.error("Failed to fetch teams:", err);
    }
  };

  const handleOnline = async () => {
    console.log("[Network] Attempting to sync offline data...");
    setPendingSync(true);
    try {
      const result = await syncOfflineRequests();
      if (result.synced > 0) {
        setError(null);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        alert(`${result.synced}개의 평가가 동기화되었습니다.`);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "동기화에 실패했습니다.";
      console.error("Sync failed:", message);
    } finally {
      setPendingSync(false);
    }
  };

  const handleScoreChange = (itemId: string, value: number) => {
    const item = items.find((i) => i.id === itemId);
    if (!item) return;

    const adjusted = Math.max(0, Math.min(value, item.max_score));
    setScores(new Map(scores.set(itemId, adjusted)));
  };

  const totalScore = Array.from(scores.values()).reduce((sum, score) => sum + score, 0);
  const maxScore = items.reduce((sum, item) => sum + item.max_score, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!selectedTeamId) {
      setError("평가할 팀을 선택하세요.");
      return;
    }

    const scoreArray: ScoreInput[] = items.map((item) => ({
      evaluation_item_id: item.id,
      score: scores.get(item.id) || 0,
    }));

    const payload = {
      team_id: selectedTeamId,
      evaluator_id: evaluatorId,
      scores: scoreArray,
    };

    setLoading(true);
    try {
      const response = await apiPost("/api/scores", payload, {
        retries: 3,
        onRetry: (attempt) => {
          setRetryAttempt(attempt);
        },
      });

      if (response.error) {
        setError(response.message || "평가 저장에 실패했습니다.");
        return;
      }

      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setError(null);
      setRetryAttempt(0);
    } catch (err) {
      if (!isOnline) {
        // Save offline
        console.log("[Offline] Saving request to local storage...");
        saveOfflineRequest("/api/scores", "POST", payload);
        setSubmitted(true);
        setError("네트워크가 연결되면 자동으로 동기화됩니다.");
        setTimeout(() => setSubmitted(false), 3000);
      } else {
        const message = err instanceof Error ? err.message : "평가 저장에 실패했습니다.";
        setError(message);
        console.error("Failed to submit:", err);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">평가 입력</h1>
          <div className="flex items-center gap-2 mt-2">
            <div
              className={`w-3 h-3 rounded-full ${isOnline ? "bg-green-500" : "bg-red-500"}`}
            />
            <span className="text-sm text-gray-600">
              {isOnline ? "온라인" : "오프라인"}
            </span>
            {pendingSync && <span className="text-sm text-blue-600">동기화 중...</span>}
          </div>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">⚠️ {error}</p>
          </div>
        </div>
      )}

      {retryAttempt > 0 && (
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-800">
              🔄 재시도 중... (시도: {retryAttempt}/3)
            </p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Team Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                평가할 팀 선택
              </label>
              <select
                value={selectedTeamId}
                onChange={(e) => setSelectedTeamId(e.target.value)}
                disabled={loading || !isOnline}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
              >
                <option value="">-- 팀을 선택하세요 --</option>
                {teams.map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Score Inputs */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">평가 항목</h2>
              {items.length === 0 ? (
                <div className="text-center py-4 text-gray-500">
                  평가 항목을 불러오는 중...
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <label className="w-32 text-sm font-medium text-gray-700">
                      {item.name}
                    </label>
                    <input
                      type="number"
                      min="0"
                      max={item.max_score}
                      value={scores.get(item.id) || 0}
                      onChange={(e) =>
                        handleScoreChange(item.id, parseInt(e.target.value) || 0)
                      }
                      disabled={loading || !isOnline}
                      className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                    />
                    <span className="text-sm text-gray-600">/ {item.max_score}점</span>
                  </div>
                ))
              )}
            </div>

            {/* Total Score */}
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-lg font-bold text-blue-900">
                💰 총점: {totalScore} / {maxScore}점
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={loading || !selectedTeamId}
                className="flex-1 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {loading ? "저장 중..." : isOnline ? "저장하기" : "오프라인 저장"}
              </button>
              <button
                type="reset"
                disabled={loading}
                className="px-6 py-3 bg-gray-300 text-gray-900 font-medium rounded-lg hover:bg-gray-400 disabled:opacity-50 transition"
              >
                초기화
              </button>
            </div>
          </form>

          {/* Success Message */}
          {submitted && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium">
                ✓ 평가가 {isOnline ? "저장" : "로컬 저장"}되었습니다!
              </p>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-2">📌 평가 안내</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• 평가할 팀을 먼저 선택해주세요.</li>
            <li>• 각 항목의 점수 범위 내에서 입력할 수 있습니다.</li>
            <li>• 범위를 초과하면 자동으로 조정됩니다.</li>
            <li>• [저장하기]를 눌러 평가를 제출하세요.</li>
            <li>• 네트워크가 끊어지면 로컬에 저장되고 복구 후 자동 동기화됩니다.</li>
            {!isOnline && <li>• 현재 오프라인 상태입니다. 네트워크 복구 시 자동 동기화됩니다.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
