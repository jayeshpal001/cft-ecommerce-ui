export interface NotificationItem {
  id: number;
  title: string;
  description: string;
  date: "today" | "yesterday" | "older";
  icon: "discount" | "wallet" | "service" | "card" | "account";
}

export const notifications: NotificationItem[] = [
  {
    id: 1,
    title: "30% Special Discount!",
    description: "Special promotion only valid today.",
    date: "today",
    icon: "discount",
  },
  {
    id: 2,
    title: "Top Up E-wallet Successfully!",
    description: "You have top up your e-wallet.",
    date: "yesterday",
    icon: "wallet",
  },
  {
    id: 3,
    title: "New Service Available!",
    description: "Now you can track order in real-time.",
    date: "yesterday",
    icon: "service",
  },
  {
    id: 4,
    title: "Credit Card Connected!",
    description: "Credit card has been linked.",
    date: "older",
    icon: "card",
  },
  {
    id: 5,
    title: "Account Setup Successfully!",
    description: "Your account has been created.",
    date: "older",
    icon: "account",
  },
];
