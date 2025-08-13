export interface AnalysisRecord {
  id: string;
  status: 'processing' | 'completed' | 'failed';
  input_content: string;
  target_keyword: string;
  optimized_imporvements?: string[];
  optimized_content?: string;
  processing_time?: number;
  created_at: string;
  completed_at?: string;
  input_url?: string;
  seo_score?: number;
  word_count?: number;
  keyword_density?: number;
  avg_sentence_length?: number;
  readability_score?: number;
  issues?: {
    [key: string]: {
      message: string;
      severity: string;
      suggestion: string;
    };
  };
}

export interface OptimizationRecord {
  id: string;
  status: 'processing' | 'completed' | 'failed';
  target_keyword: string;
  optimized_imporvements?: string[];
  optimized_content?: string;
  processing_time?: number;
  created_at: string;
  completed_at?: string;
  input_content: string;
  target_length: number;
  tone: string;
  optimized_keyword_denisty?: number;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface CreateAnalysisRequest {
  url?: string;
  content?: string;
  target_keyword: string;
}

export interface CreateOptimizationRequest {
  content: string;
  target_keyword: string;
  target_length: number;
  tone: string;
}

export interface CreateResponse {
  id: string;
  status: 'processing' | 'completed' | 'failed';
  created_at: string;
} 