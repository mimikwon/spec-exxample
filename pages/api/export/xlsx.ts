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

    // Build data for CSV format (compatible with Excel)
    const csvLines: string[] = [];

    // Header
    const itemNames = Array.from(itemMap.values())
      .sort((a, b) => a.order - b.order)
      .map((i) => i.name);
    csvLines.push(
      ["팀명", "심사위원", ...itemNames, "합계"].map((h) => `"${h}"`).join(",")
    );

    // Data rows
    const scoresByTeam = new Map<string, any[]>();
    (scores || []).forEach((score: any) => {
      if (!scoresByTeam.has(score.team_id)) {
        scoresByTeam.set(score.team_id, []);
      }
      scoresByTeam.get(score.team_id)!.push(score);
    });

    let teamRank = 1;
    const teamAverages: Array<{ name: string; avg: number; rank: number }> = [];

    (teams || []).forEach((team: any) => {
      const teamScores = scoresByTeam.get(team.id) || [];
      const evaluators = new Map<string, any[]>();

      teamScores.forEach((score: any) => {
        if (!evaluators.has(score.evaluator_id)) {
          evaluators.set(score.evaluator_id, []);
        }
        evaluators.get(score.evaluator_id)!.push(score);
      });

      const evaluatorScores: number[] = [];

      evaluators.forEach((evalScores, evaluatorId) => {
        const rowScores: any[] = [team.name, `심사위원_${evaluatorId.substring(0, 8)}`];

        // Sort by item order
        const sortedItems = Array.from(itemMap.values()).sort((a, b) => a.order - b.order);

        let total = 0;
        sortedItems.forEach((item) => {
          const score = evalScores.find((s: any) => s.evaluation_item_id === item.id)?.score || 0;
          rowScores.push(score);
          total += score;
        });

        rowScores.push(total);
        evaluatorScores.push(total);
        csvLines.push(rowScores.join(","));
      });

      // Add average row for team
      if (evaluatorScores.length > 0) {
        const avgScore = evaluatorScores.reduce((a, b) => a + b, 0) / evaluatorScores.length;
        teamAverages.push({
          name: team.name,
          avg: avgScore,
          rank: 0,
        });
      }
    });

    // Sort by average and add ranks
    teamAverages.sort((a, b) => b.avg - a.avg);
    teamAverages.forEach((team, index) => {
      team.rank = index + 1;
    });

    // Add summary section
    csvLines.push("");
    csvLines.push(["최종 순위"].map((h) => `"${h}"`).join(","));
    csvLines.push(["순위", "팀명", "평균점수"].map((h) => `"${h}"`).join(","));

    teamAverages.forEach((team) => {
      csvLines.push([team.rank, team.name, Math.round(team.avg * 100) / 100].join(","));
    });

    const csv = csvLines.join("\n");

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="hackathon-evaluation-${new Date().toISOString().split("T")[0]}.csv"`
    );

    return res.status(200).send("﻿" + csv); // BOM for Excel UTF-8 encoding
  } catch (error) {
    console.error("Export error:", error);
    return res.status(500).json({ error: "내보내기에 실패했습니다." });
  }
}
