"use client";

import { AboutCta } from "../about-cta";
import { AboutHero } from "../about-hero";
import { AboutMetrics } from "../about-metrics";
import { AboutNewsletter } from "../about-newsletter";
import { AboutResources } from "../about-resources";
import { AboutTimeline } from "../about-timeline";
import { AboutTopics } from "../about-topics";

export function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutMetrics />
      <AboutResources />
      <AboutTopics />
      <AboutTimeline />
      <AboutCta />
      <AboutNewsletter />
    </main>
  );
}
