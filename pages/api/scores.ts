import { NextApiRequest, NextApiResponse } from "next";
import { supabaseServer } from "@/lib/supabase";
import type { SubmitScoresRequest, SubmitScoresResponse, ApiErrorResponse } from "@/lib/types";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<SubmitScoresResponse | ApiErrorResponse>
) {
  const client = supabaseServer;
  if (!client) {
    return res.status(500).json({
      error: "InternalServerError",
      message: "Server configuration error",
    });
  }

  try {
    if (req.method === "POST") {
      return handleSubmitScores(client, req.body, res);
    }

    return res.status(405).json({
      error: "InternalServerError",
      message: "Method not allowed",
    });
  } catch (error) {
    console.error("API Error:", error);
    return res.status(500).json({
      error: "InternalServerError",
      message: "일시적 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
    });
  }
}

async function handleSubmitScores(
  client: any,
  body: SubmitScoresRequest,
  res: NextApiResponse
) {
  // Validation
  if (!body.team_id || !body.evaluator_id || !Array.isArray(body.scores)) {
    return res.status(400).json({
      error: "ValidationError",
      message: "team_id, evaluator_id, scores는 필수입니다",
    });
  }

  // Fetch evaluation items to validate max_score
  const { data: items, error: itemsError } = await client
    .from("evaluation_items")
    .select("id, max_score");

  if (itemsError || !items) {
    return res.status(500).json({
      error: "InternalServerError",
      message: "Failed to validate evaluation items",
    });
  }

  const itemMap = new Map(items.map((item: any) => [item.id, item.max_score]));

  // Validate scores
  for (const score of body.scores) {
    if (!itemMap.has(score.evaluation_item_id)) {
      return res.status(404).json({
        error: "NotFoundError",
        message: `평가 항목을 찾을 수 없습니다: ${score.evaluation_item_id}`,
      });
    }

    const maxScore = itemMap.get(score.evaluation_item_id);
    if (score.score < 0 || score.score > maxScore) {
      return res.status(400).json({
        error: "ValidationError",
        message: "점수가 배점을 초과했습니다",
        details: {
          evaluation_item_id: score.evaluation_item_id,
          expected_max: maxScore,
          received: score.score,
        },
      });
    }
  }

  // Ensure team exists
  const { data: teamData } = await client
    .from("teams")
    .select("id")
    .eq("id", body.team_id)
    .single();

  if (!teamData) {
    await client.from("teams").insert([{ id: body.team_id, name: `Team_${body.team_id}` }]);
  }

  // Insert/update scores (UPSERT pattern)
  const scoreRecords = body.scores.map((score) => ({
    evaluator_id: body.evaluator_id,
    team_id: body.team_id,
    evaluation_item_id: score.evaluation_item_id,
    score: score.score,
  }));

  const { error } = await client
    .from("scores")
    .upsert(scoreRecords, { onConflict: "evaluator_id,team_id,evaluation_item_id" });

  if (error) {
    console.error("Upsert error:", error);
    return res.status(500).json({
      error: "InternalServerError",
      message: "Failed to submit scores",
    });
  }

  const totalScore = body.scores.reduce((sum, score) => sum + score.score, 0);

  return res.status(201).json({
    success: true,
    message: "평가가 저장되었습니다",
    total_score: totalScore,
    saved_at: new Date().toISOString(),
  });
}
