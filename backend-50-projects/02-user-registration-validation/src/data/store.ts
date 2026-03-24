import { User } from "../types";

// Simple in-memory store
const users: Map<string, User> = new Map();

export const store = {
  // ── Users ────────────────────────────────────────────────────────
  getAllUsers(): User[] {
    return Array.from(users.values());
  },

  getUserById(id: string): User | undefined {
    return users.get(id);
  },

  getUserByEmail(email: string): User | undefined {
    return Array.from(users.values()).find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );
  },

  getUserByUsername(username: string): User | undefined {
    return Array.from(users.values()).find(
      (u) => u.username.toLowerCase() === username.toLowerCase(),
    );
  },

  createUser(user: User): User {
    users.set(user.id, user);
    return user;
  },

  updateUser(id: string, data: Partial<User>): User | undefined {
    const existing = users.get(id);
    if (!existing) return undefined;

    const updated: User = {
      ...existing,
      ...data,
      id: existing.id, // never overwrite id
      updatedAt: new Date().toISOString(),
    };
    users.set(id, updated);
    return updated;
  },

  clear(): void {
    users.clear();
  },
};
