// Database Models
export interface Team {
  id: string;
  name: string;
  created_at: string;
}

export interface EvaluationItem {
  id: string;
  name: string;
  max_score: number;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface Score {
  id: string;
  evaluator_id: string;
  team_id: string;
  evaluation_item_id: string;
  score: number;
  created_at: string;
  updated_at: string;
}

// API Request/Response Types
export interface CreateEvaluationItemRequest {
  name: string;
  max_score: number;
}

export interface UpdateEvaluationItemRequest {
  name?: string;
  max_score?: number;
}

export interface SubmitScoresRequest {
  team_id: string;
  evaluator_id: string;
  scores: Array<{
    evaluation_item_id: string;
    score: number;
  }>;
}

export interface GetEvaluationItemsResponse {
  items: EvaluationItem[];
  total_score: number;
}

export interface SubmitScoresResponse {
  success: boolean;
  message: string;
  total_score: number;
  saved_at: string;
}

export interface GetScoresResponse {
  team_id: string;
  team_name: string;
  evaluations: Array<{
    evaluator_id: string;
    evaluator_name: string;
    scores: Array<{
      evaluation_item_id: string;
      item_name: string;
      score: number;
    }>;
    total: number;
    submitted_at: string;
  }>;
  average_score: number;
  evaluator_count: number;
}

// Error Response Types
export interface ValidationError {
  error: "ValidationError";
  message: string;
  field?: string;
  details?: Record<string, unknown>;
}

export interface NotFoundError {
  error: "NotFoundError";
  message: string;
}

export interface InternalServerError {
  error: "InternalServerError";
  message: string;
}

export type ApiErrorResponse = ValidationError | NotFoundError | InternalServerError;

// Utility Types
export type ApiResponse<T> = T | ApiErrorResponse;

export function isErrorResponse(response: unknown): response is ApiErrorResponse {
  return (
    typeof response === "object" &&
    response !== null &&
    "error" in response &&
    ("message" in response)
  );
}
