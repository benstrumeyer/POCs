export interface Order {
  id: string;
  customerName: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export type OrderStatus = "pending" | "payment_processing" | "paid" | "shipped" | "delivered" | "cancelled";

export interface CreateOrderRequest {
  customerName: string;
  items: OrderItem[];
}

export interface RequestContext {
  requestId: string;
}
