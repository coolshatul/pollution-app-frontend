import { ApiResponse, ApiParams } from '../types';
import axios from 'axios';

// Simple in-memory cache to store API responses
class ApiCache {
  private cache: Map<string, { data: ApiResponse; timestamp: number }> = new Map();
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  private getCacheKey(params: ApiParams): string {
    return `${params.country}-${params.page}-${params.limit}-${params.search || ''}`;
  }

  get(params: ApiParams): ApiResponse | null {
    const key = this.getCacheKey(params);
    const cached = this.cache.get(key);

    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data;
    }

    // Remove expired cache entry
    if (cached) {
      this.cache.delete(key);
    }

    return null;
  }

  set(params: ApiParams, data: ApiResponse): void {
    const key = this.getCacheKey(params);
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  clear(): void {
    this.cache.clear();
  }
}

const cache = new ApiCache();

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export const fetchCities = async (params: ApiParams): Promise<ApiResponse> => {
  const cached = cache.get(params);
  if (cached) return cached;

  const { country, page, limit, search } = params;
  const res = await axios.get<ApiResponse>(`${API_BASE_URL}/cities`, {
    params: { country, page, limit, search }
  });

  const data = res.data;
  cache.set(params, data);
  return data;
};

// Clear cache when needed
export const clearCache = () => {
  cache.clear();
};