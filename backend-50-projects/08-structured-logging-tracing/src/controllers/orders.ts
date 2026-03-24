import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { getLogger } from "../lib/logger";
import { orderStore } from "../data/store";
import { CreateOrderRequest, Order } from "../types";

const logger = () => getLogger("orders");

/**
 * POST /api/orders
 * Creates a new order and simulates payment processing.
 */
export async function createOrder(req: Request, res: Response): Promise<void> {
  const log = logger();

  try {
    const body = req.body as CreateOrderRequest;

    // Validate request
    if (!body.customerName || !body.items || body.items.length === 0) {
      log.warn(
        { event: "order_validation_failed", body },
        "Order creation failed: missing required fields"
      );
      res.status(400).json({
        error: "customerName and at least one item are required",
      });
      return;
    }

    const orderId = uuidv4();
    const total = body.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    log.debug(
      {
        event: "order_total_calculated",
        orderId,
        itemCount: body.items.length,
        total,
      },
      `Calculated order total: $${total.toFixed(2)} for ${body.items.length} item(s)`
    );

    const order: Order = {
      id: orderId,
      customerName: body.customerName,
      items: body.items,
      total,
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    orderStore.create(order);

    log.info(
      {
        event: "order_created",
        orderId: order.id,
        customerName: order.customerName,
        total: order.total,
        itemCount: order.items.length,
      },
      `Order ${order.id} created for ${order.customerName}`
    );

    // Simulate payment processing
    await simulatePaymentProcessing(order);

    const updatedOrder = orderStore.findById(order.id);
    res.status(201).json(updatedOrder);
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    log.error(
      {
        event: "order_creation_error",
        error: error.message,
        stack: error.stack,
      },
      `Failed to create order: ${error.message}`
    );
    res.status(500).json({ error: "Internal server error" });
  }
}

/**
 * Simulates a payment processing step with logging at each stage.
 */
async function simulatePaymentProcessing(order: Order): Promise<void> {
  const log = logger();

  log.info(
    {
      event: "payment_processing_started",
      orderId: order.id,
      amount: order.total,
    },
    `Payment processing started for order ${order.id} ($${order.total.toFixed(2)})`
  );

  orderStore.update(order.id, { status: "payment_processing" });

  // Simulate async delay
  await new Promise((resolve) => setTimeout(resolve, 50));

  // Simulate occasional payment failure (10% chance)
  if (Math.random() < 0.1) {
    const paymentError = new Error("Payment gateway timeout");
    log.error(
      {
        event: "payment_failed",
        orderId: order.id,
        amount: order.total,
        error: paymentError.message,
        stack: paymentError.stack,
      },
      `Payment failed for order ${order.id}: ${paymentError.message}`
    );
    orderStore.update(order.id, { status: "pending" });
    return;
  }

  orderStore.update(order.id, { status: "paid" });

  log.info(
    {
      event: "payment_processed",
      orderId: order.id,
      amount: order.total,
    },
    `Payment processed successfully for order ${order.id}`
  );
}

/**
 * GET /api/orders
 * Returns all orders.
 */
export function getAllOrders(req: Request, res: Response): void {
  const log = logger();

  const orders = orderStore.findAll();

  log.debug(
    {
      event: "orders_listed",
      count: orders.length,
    },
    `Retrieved ${orders.length} order(s)`
  );

  res.json(orders);
}

/**
 * GET /api/orders/:id
 * Returns a single order by ID.
 */
export function getOrderById(req: Request, res: Response): void {
  const log = logger();
  const { id } = req.params;

  const order = orderStore.findById(id);

  if (!order) {
    log.warn(
      {
        event: "order_not_found",
        orderId: id,
      },
      `Order ${id} not found`
    );
    res.status(404).json({ error: "Order not found" });
    return;
  }

  log.debug(
    {
      event: "order_retrieved",
      orderId: order.id,
      status: order.status,
    },
    `Retrieved order ${order.id}`
  );

  res.json(order);
}
