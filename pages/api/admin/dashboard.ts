import { NextApiRequest, NextApiResponse } from "next";
import { supabaseServer } from "@/lib/supabase";
import type { ApiErrorResponse } from "@/lib/types";

interface DashboardResponse {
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

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<DashboardResponse | ApiErrorResponse>
) {
  const client = supabaseServer;
  if (!client) {
    return res.status(500).json({
      error: "InternalServerError",
      message: "Server configuration error",
    });
  }

  if (req.method !== "GET") {
    return res.status(405).json({
      error: "InternalServerError",
      message: "Method not allowed",
    });
  }

  try {
    // Fetch all teams
    const { data: teams } = await client.from("teams").select("*");
    const { data: items } = await client.from("evaluation_items").select("*");
    const { data: scores } = await client.from("scores").select("*");
    const { data: evaluators } = await client
      .from("scores")
      .select("evaluator_id")
      .distinct();

    const teamList = teams || [];
    const itemList = items || [];
    const scoreList = scores || [];
    const evaluatorList = evaluators || [];

    // Calculate teams summary (average scores and rankings)
    const teamScores = new Map<string, number[]>();
    scoreList.forEach((score: any) => {
      if (!teamScores.has(score.team_id)) {
        teamScores.set(score.team_id, []);
      }
      teamScores.get(score.team_id)!.push(score.score);
    });

    const teamsSummary = teamList
      .map((team: any) => {
        const scores = teamScores.get(team.id) || [];
        const avgScore = scores.length > 0 ? scores.reduce((a: number, b: number) => a + b, 0) / scores.length : 0;
        return {
          team_id: team.id,
          team_name: team.name,
          average_score: Math.round(avgScore * 100) / 100,
          evaluator_count: new Set(
            scoreList.filter((s: any) => s.team_id === team.id).map((s: any) => s.evaluator_id)
          ).size,
        };
      })
      .sort((a, b) => b.average_score - a.average_score)
      .map((team, index) => ({
        ...team,
        rank: index + 1,
      }));

    // Calculate evaluator progress
    const evaluatorTeams = new Map<string, Set<string>>();
    scoreList.forEach((score: any) => {
      if (!evaluatorTeams.has(score.evaluator_id)) {
        evaluatorTeams.set(score.evaluator_id, new Set());
      }
      evaluatorTeams.get(score.evaluator_id)!.add(score.team_id);
    });

    const evaluatorProgress = evaluatorList.map((evaluator: any) => {
      const completedTeams = Array.from(evaluatorTeams.get(evaluator.evaluator_id) || []);
      const remainingTeams = teamList
        .map((t: any) => t.id)
        .filter((teamId: string) => !completedTeams.includes(teamId));

      return {
        evaluator_id: evaluator.evaluator_id,
        evaluator_name: `심사위원_${evaluator.evaluator_id.substring(0, 8)}`,
        completed_teams: completedTeams,
        remaining_teams: remainingTeams,
      };
    });

    // Calculate item statistics
    const itemStats = new Map<string, number[]>();
    scoreList.forEach((score: any) => {
      if (!itemStats.has(score.evaluation_item_id)) {
        itemStats.set(score.evaluation_item_id, []);
      }
      itemStats.get(score.evaluation_item_id)!.push(score.score);
    });

    const itemStatistics = itemList.map((item: any) => {
      const scores = itemStats.get(item.id) || [];
      const avgScore =
        scores.length > 0 ? scores.reduce((a: number, b: number) => a + b, 0) / scores.length : 0;
      const highestScore = scores.length > 0 ? Math.max(...scores) : 0;
      const lowestScore = scores.length > 0 ? Math.min(...scores) : 0;

      return {
        evaluation_item_id: item.id,
        item_name: item.name,
        average_score: Math.round(avgScore * 100) / 100,
        max_score: item.max_score,
        highest_score: highestScore,
        lowest_score: lowestScore,
      };
    });

    return res.status(200).json({
      teams_summary: teamsSummary,
      evaluator_progress: evaluatorProgress,
      item_statistics: itemStatistics,
      total_teams: teamList.length,
      total_evaluators: evaluatorList.length,
      last_updated: new Date().toISOString(),
    });
  } catch (error) {
    console.error("API Error:", error);
    return res.status(500).json({
      error: "InternalServerError",
      message: "일시적 오류가 발생했습니다.",
    });
  }
}
