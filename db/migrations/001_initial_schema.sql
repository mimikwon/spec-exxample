-- Create Teams table
CREATE TABLE IF NOT EXISTS teams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create EvaluationItems table
CREATE TABLE IF NOT EXISTS evaluation_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  max_score INTEGER NOT NULL CHECK (max_score > 0 AND max_score <= 100),
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create Scores table
CREATE TABLE IF NOT EXISTS scores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  evaluator_id VARCHAR(255) NOT NULL,
  team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  evaluation_item_id UUID NOT NULL REFERENCES evaluation_items(id) ON DELETE CASCADE,
  score INTEGER NOT NULL CHECK (score >= 0),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(evaluator_id, team_id, evaluation_item_id)
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_scores_team ON scores(team_id);
CREATE INDEX IF NOT EXISTS idx_scores_evaluator ON scores(evaluator_id);
CREATE INDEX IF NOT EXISTS idx_scores_evaluation_item ON scores(evaluation_item_id);

-- Enable RLS (Row Level Security)
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE evaluation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE scores ENABLE ROW LEVEL SECURITY;

-- Create permissive policies (for MVP, allow all reads/writes)
CREATE POLICY "Allow all reads on teams" ON teams FOR SELECT USING (true);
CREATE POLICY "Allow all inserts on teams" ON teams FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all updates on teams" ON teams FOR UPDATE USING (true);

CREATE POLICY "Allow all reads on evaluation_items" ON evaluation_items FOR SELECT USING (true);
CREATE POLICY "Allow all inserts on evaluation_items" ON evaluation_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all updates on evaluation_items" ON evaluation_items FOR UPDATE USING (true);
CREATE POLICY "Allow all deletes on evaluation_items" ON evaluation_items FOR DELETE USING (true);

CREATE POLICY "Allow all reads on scores" ON scores FOR SELECT USING (true);
CREATE POLICY "Allow all inserts on scores" ON scores FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all updates on scores" ON scores FOR UPDATE USING (true);
