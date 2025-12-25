export type Sender = "user" | "agent";

export interface ChatMessage {
  id: number;
  sender: Sender;
  text: string;
  time?: string;
}

export const customerServiceMessages: ChatMessage[] = [
  {
    id: 1,
    sender: "agent",
    text: "Hello, good morning.",
  },
  {
    id: 2,
    sender: "agent",
    text: "I am a Customer Service, is there anything I can help you with?",
    time: "10:41 pm",
  },
  {
    id: 3,
    sender: "user",
    text: "Hi, I'm having problems with my order & payment.",
  },
  {
    id: 4,
    sender: "user",
    text: "Can you help me?",
    time: "10:50 pm",
  },
  {
    id: 5,
    sender: "agent",
    text: "Of course...",
  },
  {
    id: 6,
    sender: "agent",
    text: "Can you tell me the problem you are having so I can help solve it",
    time: "10:51 pm",
  },
];
