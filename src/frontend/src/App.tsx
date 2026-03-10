import { useMemo } from "react";
import { AboutSection } from "./components/AboutSection";
import { FeaturedDeals } from "./components/FeaturedDeals";
import { HeroSection } from "./components/HeroSection";
import { ProductRecommendations } from "./components/ProductRecommendations";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { products } from "./data/products";

export default function App() {
  const recommendations = useMemo(
    () => products.filter((p) => p.category !== "featured"),
    [],
  );

  const featuredProducts = useMemo(
    () => products.filter((p) => p.category === "featured"),
    [],
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <HeroSection />
        <ProductRecommendations products={recommendations} />
        <FeaturedDeals products={featuredProducts} />
        <AboutSection />
      </main>
      <SiteFooter />
    </div>
  );
}
