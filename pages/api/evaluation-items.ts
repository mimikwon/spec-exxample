import { NextApiRequest, NextApiResponse } from "next";
import { supabaseServer, isSupabaseConfigured } from "@/lib/supabase";
import type {
  GetEvaluationItemsResponse,
  CreateEvaluationItemRequest,
  UpdateEvaluationItemRequest,
  ApiErrorResponse,
} from "@/lib/types";

// Mock data for development
const mockEvaluationItems = [
  {
    id: "item_1",
    name: "창의성",
    max_score: 30,
    order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "item_2",
    name: "기술력",
    max_score: 40,
    order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "item_3",
    name: "완성도",
    max_score: 20,
    order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "item_4",
    name: "발표력",
    max_score: 10,
    order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<GetEvaluationItemsResponse | CreateEvaluationItemRequest | ApiErrorResponse>
) {
  const client = supabaseServer;
  const hasSupa = isSupabaseConfigured;

  if (!hasSupa && req.method !== "GET") {
    return res.status(503).json({
      error: "InternalServerError",
      message: "Supabase not configured. GET requests only in mock mode.",
    });
  }

  try {
    switch (req.method) {
      case "GET":
        return handleGet(client, res, hasSupa);
      case "POST":
        return handlePost(client, req.body, res);
      case "PUT":
        return handlePut(client, req.body, res);
      case "DELETE":
        return handleDelete(client, req.query.id as string, res);
      default:
        return res.status(405).json({
          error: "InternalServerError",
          message: "Method not allowed",
        });
    }
  } catch (error) {
    console.error("API Error:", error);
    return res.status(500).json({
      error: "InternalServerError",
      message: "일시적 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
    });
  }
}

async function handleGet(client: any, res: NextApiResponse, hasSupa: boolean) {
  // Mock mode (no Supabase)
  if (!hasSupa) {
    const total_score = mockEvaluationItems.reduce((sum, item) => sum + item.max_score, 0);
    return res.status(200).json({
      items: mockEvaluationItems,
      total_score,
    });
  }

  const { data, error } = await client.from("evaluation_items").select("*").order("order");

  if (error) {
    return res.status(500).json({
      error: "InternalServerError",
      message: "Failed to fetch evaluation items",
    });
  }

  const total_score = (data || []).reduce((sum: number, item: any) => sum + item.max_score, 0);

  return res.status(200).json({
    items: data || [],
    total_score,
  });
}

async function handlePost(client: any, body: CreateEvaluationItemRequest, res: NextApiResponse) {
  // Validation
  if (!body.name || typeof body.max_score !== "number") {
    return res.status(400).json({
      error: "ValidationError",
      message: "name과 max_score는 필수입니다",
    });
  }

  if (body.max_score < 1 || body.max_score > 100) {
    return res.status(400).json({
      error: "ValidationError",
      message: "max_score는 1-100 사이여야 합니다",
      field: "max_score",
    });
  }

  const { data, error } = await client
    .from("evaluation_items")
    .insert([
      {
        name: body.name,
        max_score: body.max_score,
        order: 0,
      },
    ])
    .select();

  if (error) {
    return res.status(500).json({
      error: "InternalServerError",
      message: "Failed to create evaluation item",
    });
  }

  return res.status(201).json(data[0]);
}

async function handlePut(client: any, body: UpdateEvaluationItemRequest, res: NextApiResponse) {
  const { id } = body as any;

  if (!id) {
    return res.status(400).json({
      error: "ValidationError",
      message: "id는 필수입니다",
    });
  }

  if (body.max_score !== undefined && (body.max_score < 1 || body.max_score > 100)) {
    return res.status(400).json({
      error: "ValidationError",
      message: "max_score는 1-100 사이여야 합니다",
      field: "max_score",
    });
  }

  const { data, error } = await client
    .from("evaluation_items")
    .update({
      name: body.name,
      max_score: body.max_score,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select();

  if (error || !data || data.length === 0) {
    return res.status(404).json({
      error: "NotFoundError",
      message: "평가 항목을 찾을 수 없습니다",
    });
  }

  return res.status(200).json(data[0]);
}

async function handleDelete(client: any, id: string, res: NextApiResponse) {
  if (!id) {
    return res.status(400).json({
      error: "ValidationError",
      message: "id는 필수입니다",
    });
  }

  const { error } = await client.from("evaluation_items").delete().eq("id", id);

  if (error) {
    return res.status(404).json({
      error: "NotFoundError",
      message: "평가 항목을 찾을 수 없습니다",
    });
  }

  return res.status(200).json({ success: true });
}
