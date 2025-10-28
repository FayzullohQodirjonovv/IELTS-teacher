export interface User {
  id: string;
  full_name: string;
  email: string;
  level: string;
  created_at: string;
  last_active: string;
}

export interface VocabularyCard {
  id: string;
  user_id: string;
  word: string;
  definition: string;
  example_sentence?: string;
  synonyms?: string[];
  next_review_date: string;
  review_count: number;
  created_at: string;
}

export interface WritingSubmission {
  id: string;
  user_id: string;
  task_type: 'task1' | 'task2';
  prompt: string;
  submission_text: string;
  feedback?: {
    grammar?: string[];
    vocabulary?: string[];
    structure?: string[];
    coherence?: string[];
  };
  band_score?: number;
  created_at: string;
}

export interface SpeakingSession {
  id: string;
  user_id: string;
  topic: string;
  questions: string[];
  answers: string[];
  feedback?: {
    fluency?: number;
    lexical_resource?: number;
    grammar?: number;
    pronunciation?: number;
    comments?: string;
  };
  overall_score?: number;
  created_at: string;
}
