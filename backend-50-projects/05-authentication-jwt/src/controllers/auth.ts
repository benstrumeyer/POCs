import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { hashPassword, verifyPassword } from "../utils/password";
import { issueTokenPair, rotateRefreshToken, revokeRefreshToken } from "../utils/jwt";
import {
  ApiResponse,
  AuthenticatedRequest,
  RegisterBody,
  LoginBody,
  RefreshBody,
  LogoutBody,
} from "../types";

const prisma = new PrismaClient();

// POST /api/auth/register
export async function register(
  req: Request<{}, ApiResponse, RegisterBody>,
  res: Response<ApiResponse>
): Promise<void> {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      res.status(400).json({
        data: null,
        error: "email, password, and name are required",
        meta: null,
      });
      return;
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      res.status(409).json({
        data: null,
        error: "A user with that email already exists",
        meta: null,
      });
      return;
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: { email, password: hashedPassword, name },
    });

    const tokens = await issueTokenPair(user.id, user.email);

    res.status(201).json({
      data: {
        user: { id: user.id, email: user.email, name: user.name, createdAt: user.createdAt },
        ...tokens,
      },
      error: null,
      meta: null,
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({
      data: null,
      error: "Internal server error",
      meta: null,
    });
  }
}

// POST /api/auth/login
export async function login(
  req: Request<{}, ApiResponse, LoginBody>,
  res: Response<ApiResponse>
): Promise<void> {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        data: null,
        error: "email and password are required",
        meta: null,
      });
      return;
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      res.status(401).json({
        data: null,
        error: "Invalid email or password",
        meta: null,
      });
      return;
    }

    const valid = await verifyPassword(password, user.password);
    if (!valid) {
      res.status(401).json({
        data: null,
        error: "Invalid email or password",
        meta: null,
      });
      return;
    }

    const tokens = await issueTokenPair(user.id, user.email);

    res.status(200).json({
      data: {
        user: { id: user.id, email: user.email, name: user.name, createdAt: user.createdAt },
        ...tokens,
      },
      error: null,
      meta: null,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({
      data: null,
      error: "Internal server error",
      meta: null,
    });
  }
}

// POST /api/auth/refresh
export async function refresh(
  req: Request<{}, ApiResponse, RefreshBody>,
  res: Response<ApiResponse>
): Promise<void> {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({
        data: null,
        error: "refreshToken is required",
        meta: null,
      });
      return;
    }

    const tokens = await rotateRefreshToken(refreshToken);

    if (!tokens) {
      res.status(401).json({
        data: null,
        error: "Invalid, expired, or revoked refresh token",
        meta: null,
      });
      return;
    }

    res.status(200).json({
      data: tokens,
      error: null,
      meta: null,
    });
  } catch (err) {
    console.error("Refresh error:", err);
    res.status(500).json({
      data: null,
      error: "Internal server error",
      meta: null,
    });
  }
}

// POST /api/auth/logout
export async function logout(
  req: Request<{}, ApiResponse, LogoutBody>,
  res: Response<ApiResponse>
): Promise<void> {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({
        data: null,
        error: "refreshToken is required",
        meta: null,
      });
      return;
    }

    const revoked = await revokeRefreshToken(refreshToken);

    if (!revoked) {
      res.status(400).json({
        data: null,
        error: "Token already revoked or not found",
        meta: null,
      });
      return;
    }

    res.status(200).json({
      data: { message: "Logged out successfully" },
      error: null,
      meta: null,
    });
  } catch (err) {
    console.error("Logout error:", err);
    res.status(500).json({
      data: null,
      error: "Internal server error",
      meta: null,
    });
  }
}

// GET /api/auth/me
export async function me(
  req: AuthenticatedRequest,
  res: Response<ApiResponse>
): Promise<void> {
  try {
    const userId = req.user!.userId;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, name: true, createdAt: true },
    });

    if (!user) {
      res.status(404).json({
        data: null,
        error: "User not found",
        meta: null,
      });
      return;
    }

    res.status(200).json({
      data: { user },
      error: null,
      meta: null,
    });
  } catch (err) {
    console.error("Me error:", err);
    res.status(500).json({
      data: null,
      error: "Internal server error",
      meta: null,
    });
  }
}
