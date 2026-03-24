import { v4 as uuidv4 } from "uuid";
import { ExternalServiceError } from "../errors";
import { PaymentResult } from "../types";

/**
 * Simulated payment service.
 * Randomly fails ~30% of the time to demonstrate ExternalServiceError.
 */
export const processPayment = async (
  userId: string,
  amount: number
): Promise<PaymentResult> => {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 100));

  const shouldFail = Math.random() < 0.3;

  if (shouldFail) {
    throw new ExternalServiceError(
      "PaymentGateway",
      `Payment of $${amount.toFixed(2)} for user "${userId}" was declined`
    );
  }

  return {
    paymentId: uuidv4(),
    status: "success",
  };
};
