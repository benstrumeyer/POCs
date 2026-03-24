import { Reservation, Slot } from "../types";

/**
 * In-memory data store.
 * Pre-seeded with some slots and a known user for demo purposes.
 */

export const reservations = new Map<string, Reservation>();

export const slots = new Map<string, Slot>([
  [
    "slot-1",
    {
      id: "slot-1",
      date: "2026-03-25",
      time: "18:00",
      capacity: 4,
      reserved: 0,
    },
  ],
  [
    "slot-2",
    {
      id: "slot-2",
      date: "2026-03-25",
      time: "19:00",
      capacity: 2,
      reserved: 2, // already full — will trigger conflict
    },
  ],
  [
    "slot-3",
    {
      id: "slot-3",
      date: "2026-03-26",
      time: "20:00",
      capacity: 6,
      reserved: 0,
    },
  ],
]);

export const knownUserIds = new Set<string>([
  "user-1",
  "user-2",
  "user-3",
]);
