// Standard API response envelope
export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  meta?: Record<string, unknown>;
}

// DTOs for creating resources
export interface CreatePostBody {
  title: string;
  content: string;
  published?: boolean;
  authorId: number;
  tagIds?: number[];
}

export interface CreateAuthorBody {
  name: string;
  email: string;
  bio?: string;
}
