import { Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AuthRequest, JwtPayload, fail } from "../types";

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret";

/**
 * Authentication middleware.
 * Extracts and verifies the JWT from the Authorization header.
 * Populates req.user on success; returns 401 on failure.
 */
export function authenticate(req: AuthRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    res.status(401).json(fail("Authentication required. Provide a Bearer token."));
    return;
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    req.user = {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    };
    next();
  } catch {
    res.status(401).json(fail("Invalid or expired token."));
  }
}
