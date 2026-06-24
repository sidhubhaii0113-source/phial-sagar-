export interface BentoItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  gradient: string;
  iconName: string;
  size: "large" | "medium" | "small";
}

export interface Message {
  id: string;
  sender: "sudhanshu" | "pihul";
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
}
