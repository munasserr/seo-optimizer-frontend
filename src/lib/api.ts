import {
  AnalysisRecord,
  OptimizationRecord,
  PaginatedResponse,
  CreateAnalysisRequest,
  CreateOptimizationRequest,
  CreateResponse,
} from '@/types';

const BASE_URL = 'http://localhost:8000/api';

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new ApiError(response.status, errorText || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Analysis API functions
export const analysisApi = {
  getAll: (page?: number): Promise<PaginatedResponse<AnalysisRecord>> =>
    apiRequest(`/analyze${page ? `?page=${page}` : ''}`),

  getById: (id: string): Promise<AnalysisRecord> =>
    apiRequest(`/analyze/${id}`),

  create: (data: CreateAnalysisRequest): Promise<CreateResponse> =>
    apiRequest('/analyze', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// Optimization API functions
export const optimizationApi = {
  getAll: (page?: number): Promise<PaginatedResponse<OptimizationRecord>> =>
    apiRequest(`/optimize${page ? `?page=${page}` : ''}`),

  getById: (id: string): Promise<OptimizationRecord> =>
    apiRequest(`/optimize/${id}`),

  create: (data: CreateOptimizationRequest): Promise<CreateResponse> =>
    apiRequest('/optimize', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

export { ApiError }; 