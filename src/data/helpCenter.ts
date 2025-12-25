export type HelpActionType =
  | "CUSTOMER_SERVICE"
  | "WHATSAPP"
  | "WEBSITE"
  | "FACEBOOK"
  | "TWITTER"
  | "INSTAGRAM";

export interface HelpItemData {
  id: number;
  label: string;
  actionType: HelpActionType;
}

export const helpCenterItems: HelpItemData[] = [
  { id: 1, label: "Customer Service", actionType: "CUSTOMER_SERVICE" },
  { id: 2, label: "Whatsapp", actionType: "WHATSAPP" },
  { id: 3, label: "Website", actionType: "WEBSITE" },
  { id: 4, label: "Facebook", actionType: "FACEBOOK" },
  { id: 5, label: "Twitter", actionType: "TWITTER" },
  { id: 6, label: "Instagram", actionType: "INSTAGRAM" },
];
