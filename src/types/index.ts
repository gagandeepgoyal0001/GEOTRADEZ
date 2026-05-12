// ─── Core domain types for Crafting Table ────────────────────────────────

export type ProductKind = "digital" | "physical" | "service" | "subscription";

export type Product = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description?: string;
  kind: ProductKind;
  category: string;
  tags: string[];
  price: number;
  compareAt?: number;
  currency: string;
  cover: string;        // gradient definition or image URL
  gradient?: string;
  rating: number;
  reviews: number;
  sales: number;
  trending?: boolean;
  featured?: boolean;
  aiGenerated?: boolean;
  creatorId: string;
};

export type Creator = {
  id: string;
  handle: string;
  name: string;
  title: string;
  avatar: string;
  bio: string;
  followers: number;
  rating: number;
  verified?: boolean;
  badges: string[];
  earnings: number;
  location?: string;
  skills: string[];
};

export type Category = {
  id: string;
  name: string;
  description: string;
  icon: string;       // lucide icon name
  count: number;
  gradient: string;
};

export type ChatChannel = {
  id: string;
  name: string;
  topic: string;
  members: number;
  online: number;
  unread?: number;
  category: "global" | "creators" | "showcase" | "ai" | "trade";
};

export type ChatMessage = {
  id: string;
  channelId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  reactions?: { emoji: string; count: number }[];
  pinned?: boolean;
};

export type AITool = {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: "image" | "video" | "code" | "writing" | "audio" | "research" | "edit";
  badge?: "new" | "pro" | "beta";
  gradient: string;
};

export type Course = {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  students: number;
  price: number | "Free";
  cover: string;
  category: string;
};
