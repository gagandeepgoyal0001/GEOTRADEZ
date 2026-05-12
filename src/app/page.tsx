import { Hero } from "@/components/home/Hero";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { AIShowcase } from "@/components/home/AIShowcase";
import { TrendingProducts } from "@/components/home/TrendingProducts";
import { FeaturedCreators } from "@/components/home/FeaturedCreators";
import { LiveActivity } from "@/components/home/LiveActivity";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { CTA } from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <FeatureGrid />
      <AIShowcase />
      <TrendingProducts />
      <Stats />
      <FeaturedCreators />
      <LiveActivity />
      <Testimonials />
      <CTA />
    </>
  );
}
