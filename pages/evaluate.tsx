import React, { useState, useEffect } from "react";
import type { EvaluationItem } from "@/lib/types";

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

  useEffect(() => {
    // Generate or retrieve evaluator ID
    const id = localStorage.getItem("evaluator_id") || generateId();
    localStorage.setItem("evaluator_id", id);
    setEvaluatorId(id);

    fetchData();
  }, []);

  const generateId = () => {
    return `evaluator_${Date.now()}`;
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/evaluation-items");
      const data = await res.json();
      setItems(data.items || []);

      // Initialize scores with 0
      const scoreMap = new Map<string, number>();
      (data.items || []).forEach((item: EvaluationItem) => {
        scoreMap.set(item.id, 0);
      });
      setScores(scoreMap);

      // TODO: Fetch teams from API (will be implemented in next issue)
      // For now, use dummy data
      setTeams([
        { id: "team_001", name: "팀A" },
        { id: "team_002", name: "팀B" },
        { id: "team_003", name: "팀C" },
        { id: "team_004", name: "팀D" },
        { id: "team_005", name: "팀E" },
      ]);
    } catch (error) {
      console.error("Failed to fetch data:", error);
      alert("데이터를 불러오는데 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const handleScoreChange = (itemId: string, value: number) => {
    const item = items.find((i) => i.id === itemId);
    if (!item) return;

    // Auto-adjust if out of range
    const adjusted = Math.max(0, Math.min(value, item.max_score));
    setScores(new Map(scores.set(itemId, adjusted)));
  };

  const totalScore = Array.from(scores.values()).reduce((sum, score) => sum + score, 0);
  const maxScore = items.reduce((sum, item) => sum + item.max_score, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedTeamId) {
      alert("평가할 팀을 선택하세요.");
      return;
    }

    const scoreArray: ScoreInput[] = items.map((item) => ({
      evaluation_item_id: item.id,
      score: scores.get(item.id) || 0,
    }));

    setLoading(true);
    try {
      const res = await fetch("/api/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          team_id: selectedTeamId,
          evaluator_id: evaluatorId,
          scores: scoreArray,
        }),
      });

      if (!res.ok) {
        const error = await res.json();
        alert(error.message || "평가 저장에 실패했습니다.");
        return;
      }

      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      alert("평가가 저장되었습니다!");
    } catch (error) {
      console.error("Failed to submit:", error);
      alert("평가 저장에 실패했습니다.");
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
        </div>
      </div>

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
                disabled={loading}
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
              {items.map((item) => (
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
                    disabled={loading}
                    className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                  />
                  <span className="text-sm text-gray-600">/ {item.max_score}점</span>
                </div>
              ))}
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
                className="flex-1 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "저장 중..." : "저장하기"}
              </button>
              <button
                type="reset"
                disabled={loading}
                className="px-6 py-3 bg-gray-300 text-gray-900 font-medium rounded-lg hover:bg-gray-400 disabled:opacity-50"
              >
                초기화
              </button>
            </div>
          </form>

          {/* Success Message */}
          {submitted && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium">✓ 평가가 성공적으로 저장되었습니다!</p>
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
            <li>• 이전 평가를 다시 입력하면 자동으로 수정됩니다.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
