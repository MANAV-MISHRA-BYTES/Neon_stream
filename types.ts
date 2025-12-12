export interface Movie {
  id: number;
  title: string;
  poster: string;
  description: string;
  cast: string[];
  rating: number; // 1.0 to 5.0
  year: number;
  genre: string[];
  language: string;
}

export interface FilterState {
  genre: string;
  timeline: string;
  minRating: number;
  language: string;
  actorSearch: string;
}

export interface GeminiResponse {
  recommendation: string;
}
