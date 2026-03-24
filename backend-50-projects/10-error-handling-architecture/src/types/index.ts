export interface Reservation {
  id: string;
  userId: string;
  slotId: string;
  date: string;
  time: string;
  partySize: number;
  status: "confirmed" | "cancelled" | "pending";
  paymentId: string | null;
  createdAt: string;
}

export interface Slot {
  id: string;
  date: string;
  time: string;
  capacity: number;
  reserved: number;
}

export interface CreateReservationBody {
  userId?: string;
  slotId?: string;
  date?: string;
  time?: string;
  partySize?: number;
}

export interface FieldError {
  field: string;
  message: string;
}

export interface ApiResponse<T = unknown> {
  data: T | null;
  error: {
    code: string;
    message: string;
    details?: FieldError[] | Record<string, unknown>;
  } | null;
  meta: {
    timestamp: string;
    requestId?: string;
  };
}

export interface PaymentResult {
  paymentId: string;
  status: "success" | "failed";
}
