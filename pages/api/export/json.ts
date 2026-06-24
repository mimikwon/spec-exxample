import { NextApiRequest, NextApiResponse } from "next";
import { supabaseServer } from "@/lib/supabase";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const client = supabaseServer;
  if (!client) {
    return res.status(500).json({ error: "Server configuration error" });
  }

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { data: teams } = await client.from("teams").select("*");
    const { data: scores } = await client.from("scores").select("*");
    const { data: items } = await client.from("evaluation_items").select("*");

    const itemMap = new Map(items?.map((i: any) => [i.id, i]) || []);
    const scoresByTeam = new Map<string, any[]>();

    (scores || []).forEach((score: any) => {
      if (!scoresByTeam.has(score.team_id)) {
        scoresByTeam.set(score.team_id, []);
      }
      scoresByTeam.get(score.team_id)!.push(score);
    });

    const teamsList = teams?.map((team: any) => {
      const teamScores = scoresByTeam.get(team.id) || [];
      const evaluations = new Map<string, any>();

      teamScores.forEach((score: any) => {
        if (!evaluations.has(score.evaluator_id)) {
          evaluations.set(score.evaluator_id, {
            evaluator_id: score.evaluator_id,
            evaluator_name: `심사위원_${score.evaluator_id.substring(0, 8)}`,
            scores: [],
            total: 0,
          });
        }
        evaluations.get(score.evaluator_id)!.scores.push({
          evaluation_item_id: score.evaluation_item_id,
          item_name: itemMap.get(score.evaluation_item_id)?.name || "Unknown",
          score: score.score,
        });
      });

      // Calculate totals
      evaluations.forEach((eval) => {
        eval.total = eval.scores.reduce((sum: number, s: any) => sum + s.score, 0);
      });

      const evaluationList = Array.from(evaluations.values());
      const avgScore =
        evaluationList.length > 0
          ? evaluationList.reduce((sum: number, e) => sum + e.total, 0) / evaluationList.length
          : 0;

      return {
        team_id: team.id,
        team_name: team.name,
        average_score: Math.round(avgScore * 100) / 100,
        evaluations: evaluationList,
      };
    }) || [];

    // Sort by average score
    teamsList.sort((a, b) => b.average_score - a.average_score);

    // Add rankings
    teamsList.forEach((team, index) => {
      (team as any).rank = index + 1;
    });

    res.setHeader("Content-Type", "application/json");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="hackathon-evaluation-${new Date().toISOString().split("T")[0]}.json"`
    );

    return res.status(200).json({
      exported_at: new Date().toISOString(),
      teams: teamsList,
    });
  } catch (error) {
    console.error("Export error:", error);
    return res.status(500).json({ error: "내보내기에 실패했습니다." });
  }
}
