import jwt from "jsonwebtoken";
import crypto from "crypto";
import { PrismaClient } from "@prisma/client";
import { TokenPayload, TokenPair } from "../types";

const prisma = new PrismaClient();

function getAccessSecret(): string {
  const secret = process.env.JWT_ACCESS_SECRET;
  if (!secret) throw new Error("JWT_ACCESS_SECRET is not defined");
  return secret;
}

function getRefreshSecret(): string {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) throw new Error("JWT_REFRESH_SECRET is not defined");
  return secret;
}

function getAccessExpiry(): string {
  return process.env.ACCESS_TOKEN_EXPIRY || "15m";
}

function getRefreshExpiry(): string {
  return process.env.REFRESH_TOKEN_EXPIRY || "7d";
}

/** Parse a duration string like "15m" or "7d" into milliseconds. */
function parseDuration(duration: string): number {
  const match = duration.match(/^(\d+)([smhd])$/);
  if (!match) throw new Error(`Invalid duration format: ${duration}`);
  const value = parseInt(match[1], 10);
  const unit = match[2];
  const multipliers: Record<string, number> = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };
  return value * multipliers[unit];
}

export function generateAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, getAccessSecret(), {
    expiresIn: getAccessExpiry(),
  });
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, getAccessSecret()) as TokenPayload;
}

/**
 * Create a refresh token, store it in the DB, and return the raw token string.
 */
export async function generateRefreshToken(
  userId: string
): Promise<string> {
  const token = crypto.randomBytes(64).toString("hex");
  const expiresAt = new Date(Date.now() + parseDuration(getRefreshExpiry()));

  await prisma.refreshToken.create({
    data: {
      token,
      userId,
      expiresAt,
    },
  });

  return token;
}

/**
 * Issue a fresh access + refresh token pair for a user.
 */
export async function issueTokenPair(
  userId: string,
  email: string
): Promise<TokenPair> {
  const accessToken = generateAccessToken({ userId, email });
  const refreshToken = await generateRefreshToken(userId);
  return { accessToken, refreshToken };
}

/**
 * Rotate a refresh token: revoke the old one and issue a new pair.
 * Returns null if the provided token is invalid, expired, or already revoked.
 */
export async function rotateRefreshToken(
  oldToken: string
): Promise<TokenPair | null> {
  const stored = await prisma.refreshToken.findUnique({
    where: { token: oldToken },
    include: { user: true },
  });

  if (!stored || stored.revoked || stored.expiresAt < new Date()) {
    // If the token was already revoked, this could indicate token theft.
    // Revoke ALL tokens for the user as a precaution.
    if (stored && stored.revoked) {
      await prisma.refreshToken.updateMany({
        where: { userId: stored.userId },
        data: { revoked: true },
      });
    }
    return null;
  }

  // Revoke the old token
  await prisma.refreshToken.update({
    where: { id: stored.id },
    data: { revoked: true },
  });

  // Issue new pair
  return issueTokenPair(stored.userId, stored.user.email);
}

/**
 * Revoke a specific refresh token (used on logout).
 */
export async function revokeRefreshToken(token: string): Promise<boolean> {
  const stored = await prisma.refreshToken.findUnique({
    where: { token },
  });

  if (!stored || stored.revoked) return false;

  await prisma.refreshToken.update({
    where: { id: stored.id },
    data: { revoked: true },
  });

  return true;
}
