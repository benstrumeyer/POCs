import { v4 as uuidv4 } from "uuid";
import {
  NotFoundError,
  ValidationError,
  ConflictError,
} from "../errors";
import { reservations, slots, knownUserIds } from "../data/store";
import { processPayment } from "./paymentService";
import { CreateReservationBody, FieldError, Reservation } from "../types";

export const createReservation = async (
  body: CreateReservationBody
): Promise<Reservation> => {
  // --- Validation ---
  const fieldErrors: FieldError[] = [];

  if (!body.userId || typeof body.userId !== "string") {
    fieldErrors.push({ field: "userId", message: "userId is required" });
  }
  if (!body.slotId || typeof body.slotId !== "string") {
    fieldErrors.push({ field: "slotId", message: "slotId is required" });
  }
  if (!body.partySize || typeof body.partySize !== "number" || body.partySize < 1) {
    fieldErrors.push({
      field: "partySize",
      message: "partySize must be a positive integer",
    });
  }

  if (fieldErrors.length > 0) {
    throw new ValidationError("Invalid reservation data", fieldErrors);
  }

  // At this point we know fields are present (guarded above)
  const userId = body.userId!;
  const slotId = body.slotId!;
  const partySize = body.partySize!;

  // --- User existence check ---
  if (!knownUserIds.has(userId)) {
    throw new NotFoundError("User", userId);
  }

  // --- Slot existence & availability ---
  const slot = slots.get(slotId);
  if (!slot) {
    throw new NotFoundError("Slot", slotId);
  }

  const remainingCapacity = slot.capacity - slot.reserved;
  if (remainingCapacity < partySize) {
    throw new ConflictError(
      `Slot "${slotId}" on ${slot.date} at ${slot.time} cannot accommodate ` +
        `${partySize} guest(s). Remaining capacity: ${remainingCapacity}`
    );
  }

  // --- Payment (may throw ExternalServiceError) ---
  const pricePerGuest = 25;
  const paymentResult = await processPayment(userId, partySize * pricePerGuest);

  // --- Persist reservation ---
  const reservation: Reservation = {
    id: uuidv4(),
    userId,
    slotId,
    date: slot.date,
    time: slot.time,
    partySize,
    status: "confirmed",
    paymentId: paymentResult.paymentId,
    createdAt: new Date().toISOString(),
  };

  slot.reserved += partySize;
  reservations.set(reservation.id, reservation);

  return reservation;
};

export const getReservationById = (id: string): Reservation => {
  const reservation = reservations.get(id);
  if (!reservation) {
    throw new NotFoundError("Reservation", id);
  }
  return reservation;
};

export const cancelReservation = (id: string): Reservation => {
  const reservation = reservations.get(id);
  if (!reservation) {
    throw new NotFoundError("Reservation", id);
  }

  // Restore slot capacity
  const slot = slots.get(reservation.slotId);
  if (slot) {
    slot.reserved = Math.max(0, slot.reserved - reservation.partySize);
  }

  reservation.status = "cancelled";
  return reservation;
};

export const listReservations = (): Reservation[] => {
  return Array.from(reservations.values());
};
