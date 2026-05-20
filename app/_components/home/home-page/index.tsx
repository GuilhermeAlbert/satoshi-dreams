"use client";

import { CategoryRow } from "../category-row";
import { ClosingBanner } from "../closing-banner";
import { CommunityStrip } from "../community-strip";
import { DreamMetricsStrip } from "../dream-metrics-strip";
import { FeaturedDreams } from "../featured-dreams";
import { FortuneScale } from "../fortune-scale";
import { Hero } from "../hero";
import { NewsletterStrip } from "../newsletter-strip";

export function HomePage() {
  return (
    <main>
      <Hero />
      <CategoryRow />
      <FortuneScale />
      <FeaturedDreams />
      <DreamMetricsStrip />
      <CommunityStrip />
      <ClosingBanner />
      <NewsletterStrip />
    </main>
  );
}
