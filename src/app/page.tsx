import { type ReactNode } from "react";
import { AdSlot } from "@/components/sites/insidehighered/AdSlot";
import { CardSlider } from "@/components/sites/insidehighered/CardSlider";
import { CollectionSection } from "@/components/sites/insidehighered/CollectionSection";
import { deepDives, editorsPicks, quickTakes } from "@/components/sites/insidehighered/data";
import { HomeHero } from "@/components/sites/insidehighered/HomeHero";
import { MoreToExplore } from "@/components/sites/insidehighered/MoreToExplore";
import { OpinionColumns } from "@/components/sites/insidehighered/OpinionColumns";
import { PodcastsSection } from "@/components/sites/insidehighered/PodcastsSection";
import { ResourcesSlider } from "@/components/sites/insidehighered/ResourcesSlider";
import { SubscribePanel } from "@/components/sites/insidehighered/SubscribePanel";
import { ThumbnailCard } from "@/components/sites/insidehighered/ThumbnailCard";

function PaddedSlider({ title, id, children }: { title: string; id: string; children: ReactNode }) {
  return (
    <section id={id} className="px-3 pb-[60px] md:px-12 xl:px-[60px]">
      <CardSlider title={title}>{children}</CardSlider>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <AdSlot variant="billboard" />

      <main className="overflow-hidden">
        <h1 className="sr-only">Inside Higher Ed</h1>
        <div id="hero">
          <HomeHero />
        </div>

        <PaddedSlider id="quick-takes" title="Quick Takes">
          {quickTakes.map((slide) => (
            <ThumbnailCard key={slide.title} slide={slide} />
          ))}
        </PaddedSlider>

        <div id="subscribe">
          <SubscribePanel />
        </div>

        <AdSlot variant="leaderboard" />

        <section id="opinion" className="pb-[60px]">
          <OpinionColumns />
        </section>

        <PaddedSlider id="deep-dives" title="Deep Dives">
          {deepDives.map((slide) => (
            <ThumbnailCard key={slide.title} slide={slide} />
          ))}
        </PaddedSlider>

        <AdSlot variant="leaderboard" />

        <section id="resources" className="pb-[60px]">
          <ResourcesSlider />
        </section>

        <section id="podcasts" className="pb-[60px]">
          <PodcastsSection />
        </section>

        <AdSlot variant="leaderboard" />

        <PaddedSlider id="editors-picks" title="Editors’ Picks">
          {editorsPicks.map((slide) => (
            <ThumbnailCard key={slide.title} slide={slide} />
          ))}
        </PaddedSlider>

        <CollectionSection />
        <MoreToExplore />
      </main>
    </>
  );
}
