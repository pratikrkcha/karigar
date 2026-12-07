import { KarigarScrollCanvas } from "@/components/KarigarScrollCanvas";
import { OrganicSectionDivider } from "@/components/OrganicSectionDivider";
import { KarigarIntroduction } from "@/components/KarigarIntroduction";
import { EditorialStatement } from "@/components/EditorialStatement";
import { CraftDiscovery } from "@/components/CraftDiscovery";
import { MakerJourney } from "@/components/MakerJourney";
import { LandingFooter } from "@/components/LandingFooter";
import { getFramePaths, SAMPLED_BACKDROP } from "@/lib/frames";

export default function HomePage() {
  const frames = getFramePaths();

  return (
    <main className="w-full overflow-x-clip">
      {frames.length > 0 && (
        <link rel="preload" as="image" href={frames[0]} fetchPriority="high" />
      )}

      {/* Hero: Sticky Scroll-Controlled Embroidery Sequence + Editorial Overlay */}
      <KarigarScrollCanvas frames={frames} sampledBackdrop={SAMPLED_BACKDROP} />

      {/* Organic Torn-Paper Transition entering below final embroidery frame */}
      <OrganicSectionDivider
        topColor="linear-gradient(90deg, #E1D4C2 0%, #DBCBBA 50%, #D8C6B2 100%)"
        bottomColor="#F9DFA9"
        backFoldColor="#F2D292"
        variant="torn-paper"
      />

      {/* Section Two: Philosophy & Three Architectural Discovery Cards */}
      <KarigarIntroduction />

      {/* Section Three: Oversized Editorial Statement & Vintage Photo Collage */}
      <EditorialStatement />

      {/* Soft Hand-Stitched Layering into Craft Discovery */}
      <OrganicSectionDivider
        topColor="#F9DFA9"
        bottomColor="#F5D693"
        variant="soft-wave"
      />

      {/* Section Four: Discover the World of Indian Craftsmanship */}
      <CraftDiscovery />

      {/* Soft Transition back into Warm Parchment */}
      <OrganicSectionDivider
        topColor="#F5D693"
        bottomColor="#F9DFA9"
        variant="soft-wave"
      />

      {/* Section Five: From the Maker to You (Crimson Thread Journey) */}
      <MakerJourney />

      {/* Final Torn-Paper Divider into Deep Brick Terracotta Closing Section */}
      <OrganicSectionDivider
        topColor="#F9DFA9"
        bottomColor="#8D382C"
        backFoldColor="#A34D3A"
        accentLineColor="#F9DFA9"
        variant="torn-paper"
      />

      {/* Final Editorial Closing Section & Minimal Footer */}
      <LandingFooter />
    </main>
  );
}
