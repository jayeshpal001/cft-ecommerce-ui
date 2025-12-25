export type FAQCategory = "General" | "Account" | "Service" | "Payment";

export interface FAQ {
  id: number;
  category: FAQCategory;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: 1,
    category: "General",
    question: "How do I make a purchase?",
    answer:
      "When you find a product you want to purchase, tap on it to view details, then tap the 'Add to Cart' button. Follow the on-screen instructions to complete your purchase.",
  },
  {
    id: 2,
    category: "Payment",
    question: "What payment methods are accepted?",
    answer:
      "We accept credit cards, debit cards, Apple Pay, and cash on delivery (where available).",
  },
  {
    id: 3,
    category: "Service",
    question: "How do I track my orders?",
    answer:
      "Go to the 'My Orders' section in your account and tap on an order to track its delivery status.",
  },
  {
    id: 4,
    category: "Service",
    question: "Can I cancel or return an order?",
    answer:
      "Yes, orders can be cancelled or returned based on our return policy. Visit the order details page for more information.",
  },
  {
    id: 5,
    category: "Account",
    question: "How can I contact customer support?",
    answer:
      "You can contact customer support via the Help Center or email us directly from the app.",
  },
  
];
