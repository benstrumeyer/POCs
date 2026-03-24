import { Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { AuthRequest, Role, ok, fail } from "../types";

const prisma = new PrismaClient();

const VALID_ROLES: Role[] = ["reader", "author", "editor", "admin"];

/** GET /users — admin only (user:manage) */
export async function listUsers(_req: AuthRequest, res: Response): Promise<void> {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, name: true, role: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    });

    res.json(ok(users, { count: users.length }));
  } catch {
    res.status(500).json(fail("Failed to list users."));
  }
}

/** GET /users/:id — admin only */
export async function getUser(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id);
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        _count: { select: { articles: true, comments: true } },
      },
    });

    if (!user) {
      res.status(404).json(fail("User not found."));
      return;
    }

    res.json(ok(user));
  } catch {
    res.status(500).json(fail("Failed to fetch user."));
  }
}

/** PUT /users/:id/role — change a user's role (admin only) */
export async function updateUserRole(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id);
    const { role } = req.body;

    if (!role || !VALID_ROLES.includes(role)) {
      res.status(400).json(fail(`role must be one of: ${VALID_ROLES.join(", ")}`));
      return;
    }

    // Prevent admin from demoting themselves
    if (req.user!.userId === id && role !== "admin") {
      res.status(400).json(fail("You cannot change your own role."));
      return;
    }

    const user = await prisma.user.update({
      where: { id },
      data: { role },
      select: { id: true, email: true, name: true, role: true },
    });

    res.json(ok(user));
  } catch {
    res.status(500).json(fail("Failed to update user role."));
  }
}

/** DELETE /users/:id — admin only */
export async function deleteUser(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id);

    if (req.user!.userId === id) {
      res.status(400).json(fail("You cannot delete your own account."));
      return;
    }

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      res.status(404).json(fail("User not found."));
      return;
    }

    await prisma.user.delete({ where: { id } });

    res.json(ok({ deleted: true, id }));
  } catch {
    res.status(500).json(fail("Failed to delete user."));
  }
}
