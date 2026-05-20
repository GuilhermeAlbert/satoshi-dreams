import type { IconName } from "@/types";

export type AboutMetric = {
  icon: IconName;
  label: string;
  tone?: "solid" | "soft";
  value: string;
};

export type AboutCard = {
  description: string;
  icon: IconName;
  title: string;
  tone: "orange" | "violet" | "green" | "blue" | "gold" | "purple" | "sage";
};

export type AboutTopic = {
  description: string;
  icon: IconName;
  title: string;
  tone: AboutCard["tone"];
};

export type AboutTimelineItem = {
  description: string;
  icon: IconName;
  title: string;
};

export const aboutMetrics: AboutMetric[] = [
  {
    icon: "bitcoin",
    label: "maximum supply",
    tone: "solid",
    value: "1,000,000 BTC",
  },
  {
    icon: "wallet",
    label: "movements on blockchain",
    value: "zero",
  },
  {
    icon: "spark",
    label: "possibilities",
    value: "infinite",
  },
  {
    icon: "user",
    label: "(or maybe not)",
    value: "1 person",
  },
];

export const aboutResources: AboutCard[] = [
  {
    description: "Understand money, scarcity and sound value.",
    icon: "bitcoin",
    title: "Bitcoin Fundamentals",
    tone: "orange",
  },
  {
    description: "Discover how the most trustless system works.",
    icon: "cubes",
    title: "Blockchain Essentials",
    tone: "violet",
  },
  {
    description: "Explore decentralized finance and new opportunities.",
    icon: "chart",
    title: "DeFi & Finance",
    tone: "green",
  },
  {
    description: "Protect your assets and take control of your keys.",
    icon: "lock",
    title: "Security & Self-Custody",
    tone: "blue",
  },
  {
    description: "Step-by-step content for every level.",
    icon: "compass",
    title: "Guides & Tutorials",
    tone: "gold",
  },
  {
    description: "Deep insights about Bitcoin, economics and society.",
    icon: "fileText",
    title: "Articles & Research",
    tone: "purple",
  },
];

export const aboutTopics: AboutTopic[] = [
  {
    description: "The foundation of a new economy.",
    icon: "bitcoin",
    title: "Bitcoin",
    tone: "gold",
  },
  {
    description: "The trustless technology layer.",
    icon: "cubes",
    title: "Blockchain",
    tone: "violet",
  },
  {
    description: "Open finance for everyone.",
    icon: "diamond",
    title: "DeFi",
    tone: "sage",
  },
  {
    description: "Your keys, your freedom.",
    icon: "shield",
    title: "Security",
    tone: "green",
  },
  {
    description: "Understanding incentives and cycles.",
    icon: "coins",
    title: "Economics",
    tone: "orange",
  },
  {
    description: "Ideas that inspire the change.",
    icon: "globe",
    title: "Philosophy",
    tone: "sage",
  },
];

export const aboutTimeline: AboutTimelineItem[] = [
  {
    description: "The Bitcoin whitepaper is published.",
    icon: "document",
    title: "2008",
  },
  {
    description: "The Bitcoin network comes to life.",
    icon: "bitcoin",
    title: "2009",
  },
  {
    description: "A global community begins to grow.",
    icon: "group",
    title: "2010+",
  },
  {
    description: "The journey continues. The future is open.",
    icon: "rocket",
    title: "Today",
  },
];
