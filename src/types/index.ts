// TypeScript interfaces for the application
export interface City {
  name: string;
  country: string;
  pollution: number;
  description: string;
  thumbnail: string | null;
}

export interface ApiResponse {
  page: number;
  limit: number;
  total: number;
  validCityCount: number;
  cities: City[];
}

export interface ApiParams {
  country: string;
  page: number;
  limit: number;
  search?: string;
}

export type CountryCode = 'PL' | 'DE' | 'ES' | 'FR';

export interface CountryOption {
  code: CountryCode;
  name: string;
}