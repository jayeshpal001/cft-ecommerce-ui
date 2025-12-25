import { products } from "./products";

export type OrderStatus = "In Transit" | "Picked" | "Packing" | "Completed";

export interface OrderItem {
  id: number;
  product: typeof products[number];
  size: string;
  price: number;
  status: OrderStatus;
  rating?: number; // ⭐ new (only for completed)
}

/* Ongoing Orders (same as before) */
export const ongoingOrders: OrderItem[] = [
  {
    id: 1,
    product: products[0],
    size: "M",
    price: 1190,
    status: "In Transit",
  },
  {
    id: 2,
    product: products[1],
    size: "L",
    price: 1100,
    status: "Picked",
  },
];

/* Completed Orders */
export const completedOrders: OrderItem[] = [
  {
    id: 3,
    product: products[0],
    size: "M",
    price: 1190,
    status: "Completed",
  },
  {
    id: 4,
    product: products[1],
    size: "L",
    price: 1100,
    status: "Completed",
    rating: 4.5,
  },
  {
    id: 5,
    product: products[2],
    size: "L",
    price: 1690,
    status: "Completed",
  },
  {
    id: 6,
    product: products[3],
    size: "S",
    price: 1290,
    status: "Completed",
  },
  {
    id: 7,
    product: products[4],
    size: "M",
    price: 1341,
    status: "Completed",
    rating: 3.5,
  },
];
