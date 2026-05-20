import type { AboutCard, AboutTopic } from "@/data/about";

export type AboutVisualCardProps = {
  item: AboutCard | AboutTopic;
  variant?: "resource" | "topic";
};
