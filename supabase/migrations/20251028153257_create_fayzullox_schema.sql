/*
  # Fayzullox English Teacher Platform - Initial Schema

  1. New Tables
    - `users`
      - `id` (uuid, primary key)
      - `full_name` (text)
      - `email` (text, unique)
      - `level` (text) - IELTS level (e.g., Pre-Intermediate, Intermediate, Advanced)
      - `created_at` (timestamptz)
      - `last_active` (timestamptz)
    
    - `vocabulary_cards`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key)
      - `word` (text)
      - `definition` (text)
      - `example_sentence` (text)
      - `synonyms` (text[])
      - `next_review_date` (timestamptz) - for SRS
      - `review_count` (integer)
      - `created_at` (timestamptz)
    
    - `writing_submissions`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key)
      - `task_type` (text) - 'task1' or 'task2'
      - `prompt` (text)
      - `submission_text` (text)
      - `feedback` (jsonb) - stores grammar, vocabulary, structure feedback
      - `band_score` (decimal)
      - `created_at` (timestamptz)
    
    - `speaking_sessions`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key)
      - `topic` (text)
      - `questions` (jsonb)
      - `answers` (jsonb)
      - `feedback` (jsonb) - fluency, vocabulary, grammar, pronunciation scores
      - `overall_score` (decimal)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text UNIQUE NOT NULL,
  level text DEFAULT 'Beginner',
  created_at timestamptz DEFAULT now(),
  last_active timestamptz DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create vocabulary_cards table
CREATE TABLE IF NOT EXISTS vocabulary_cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  word text NOT NULL,
  definition text NOT NULL,
  example_sentence text,
  synonyms text[],
  next_review_date timestamptz DEFAULT now(),
  review_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE vocabulary_cards ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own vocabulary cards"
  ON vocabulary_cards FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own vocabulary cards"
  ON vocabulary_cards FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own vocabulary cards"
  ON vocabulary_cards FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own vocabulary cards"
  ON vocabulary_cards FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create writing_submissions table
CREATE TABLE IF NOT EXISTS writing_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  task_type text NOT NULL CHECK (task_type IN ('task1', 'task2')),
  prompt text NOT NULL,
  submission_text text NOT NULL,
  feedback jsonb DEFAULT '{}',
  band_score decimal(3,1),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE writing_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own writing submissions"
  ON writing_submissions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own writing submissions"
  ON writing_submissions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own writing submissions"
  ON writing_submissions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own writing submissions"
  ON writing_submissions FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create speaking_sessions table
CREATE TABLE IF NOT EXISTS speaking_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  topic text NOT NULL,
  questions jsonb DEFAULT '[]',
  answers jsonb DEFAULT '[]',
  feedback jsonb DEFAULT '{}',
  overall_score decimal(3,1),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE speaking_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own speaking sessions"
  ON speaking_sessions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own speaking sessions"
  ON speaking_sessions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own speaking sessions"
  ON speaking_sessions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own speaking sessions"
  ON speaking_sessions FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_vocabulary_cards_user_id ON vocabulary_cards(user_id);
CREATE INDEX IF NOT EXISTS idx_vocabulary_cards_next_review ON vocabulary_cards(next_review_date);
CREATE INDEX IF NOT EXISTS idx_writing_submissions_user_id ON writing_submissions(user_id);
CREATE INDEX IF NOT EXISTS idx_speaking_sessions_user_id ON speaking_sessions(user_id);