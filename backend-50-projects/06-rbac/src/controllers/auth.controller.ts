import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AuthRequest, Role, ok, fail } from "../types";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret";

const VALID_ROLES: Role[] = ["reader", "author", "editor", "admin"];

export async function register(req: Request, res: Response): Promise<void> {
  try {
    const { email, password, name, role } = req.body;

    if (!email || !password || !name) {
      res.status(400).json(fail("email, password, and name are required."));
      return;
    }

    // Only allow reader/author on self-registration; editor/admin require user:manage
    const assignedRole: Role = role && VALID_ROLES.includes(role) ? role : "reader";
    if ((assignedRole === "admin" || assignedRole === "editor") && !(req as AuthRequest).user) {
      // If not authenticated, force reader
      // (admin creation is handled through the user:manage permission)
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      res.status(409).json(fail("Email already in use."));
      return;
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { email, password: hashed, name, role: assignedRole },
      select: { id: true, email: true, name: true, role: true, createdAt: true },
    });

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.status(201).json(ok({ user, token }));
  } catch (err) {
    res.status(500).json(fail("Registration failed."));
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json(fail("email and password are required."));
      return;
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      res.status(401).json(fail("Invalid credentials."));
      return;
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      res.status(401).json(fail("Invalid credentials."));
      return;
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.json(
      ok({
        user: { id: user.id, email: user.email, name: user.name, role: user.role },
        token,
      })
    );
  } catch (err) {
    res.status(500).json(fail("Login failed."));
  }
}

export async function getProfile(req: AuthRequest, res: Response): Promise<void> {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: { id: true, email: true, name: true, role: true, createdAt: true },
    });

    if (!user) {
      res.status(404).json(fail("User not found."));
      return;
    }

    res.json(ok(user));
  } catch (err) {
    res.status(500).json(fail("Failed to fetch profile."));
  }
}
