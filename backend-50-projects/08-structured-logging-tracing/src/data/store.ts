import { Order } from "../types";

/**
 * Simple in-memory store for orders.
 */
class OrderStore {
  private orders: Map<string, Order> = new Map();

  create(order: Order): Order {
    this.orders.set(order.id, order);
    return order;
  }

  findById(id: string): Order | undefined {
    return this.orders.get(id);
  }

  findAll(): Order[] {
    return Array.from(this.orders.values());
  }

  update(id: string, updates: Partial<Order>): Order | undefined {
    const existing = this.orders.get(id);
    if (!existing) return undefined;

    const updated: Order = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.orders.set(id, updated);
    return updated;
  }
}

export const orderStore = new OrderStore();
