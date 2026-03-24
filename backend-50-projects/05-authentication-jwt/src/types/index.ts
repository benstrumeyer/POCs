import { Request } from "express";

export interface TokenPayload {
  userId: string;
  email: string;
}

export interface AuthenticatedRequest extends Request {
  user?: TokenPayload;
}

export interface ApiResponse<T = unknown> {
  data: T | null;
  error: string | null;
  meta: Record<string, unknown> | null;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface RegisterBody {
  email: string;
  password: string;
  name: string;
}

export interface LoginBody {
  email: string;
  password: string;
}

export interface RefreshBody {
  refreshToken: string;
}

export interface LogoutBody {
  refreshToken: string;
}
