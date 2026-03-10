import { Button } from "@/components/ui/button";
import { ArrowDown, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export function HeroSection() {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="gradient-hero min-h-[88vh] flex items-center relative overflow-hidden">
      {/* Decorative orbs */}
      <div
        className="absolute top-20 right-[10%] w-72 h-72 rounded-full opacity-30 blur-3xl"
        style={{ background: "oklch(0.75 0.12 280)" }}
      />
      <div
        className="absolute bottom-20 left-[5%] w-48 h-48 rounded-full opacity-20 blur-2xl"
        style={{ background: "oklch(0.70 0.15 265)" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl"
        style={{ background: "oklch(0.65 0.18 275)" }}
      />

      <div className="container mx-auto px-4 py-24 relative z-10">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-primary/20 text-primary text-sm font-semibold mb-6 shadow-xs"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <Sparkles className="w-4 h-4" />
            Curated deals, updated daily
          </motion.div>

          <motion.h1
            className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl leading-[1.05] text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Discover the{" "}
            <span
              className="inline-block"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.42 0.26 285), oklch(0.62 0.22 260))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Best Deals
            </span>
            , <br className="hidden sm:block" />
            Curated for You
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            Hand-picked products at unbeatable prices. We search the web so you
            don't have to — saving you time and money every single day.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Button
              onClick={scrollToProducts}
              data-ocid="hero.primary_button"
              size="lg"
              className="gradient-cta text-primary-foreground border-0 px-8 py-6 text-base font-semibold rounded-xl shadow-lg hover:opacity-90 transition-opacity gap-2"
            >
              Browse Deals
              <ArrowDown className="w-5 h-5" />
            </Button>
            <Button
              onClick={() =>
                document
                  .getElementById("featured")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              variant="outline"
              size="lg"
              className="px-8 py-6 text-base font-semibold rounded-xl border-primary/30 text-primary hover:bg-primary/5"
            >
              Featured Picks
            </Button>
          </motion.div>

          <motion.div
            className="flex items-center gap-6 mt-12 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>500+ Curated Products</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>Updated Daily</span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: "oklch(0.62 0.18 200)" }}
              />
              <span>Trusted Links</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{
          repeat: Number.POSITIVE_INFINITY,
          duration: 1.8,
          ease: "easeInOut",
        }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center pt-1.5">
          <div className="w-1.5 h-2.5 rounded-full bg-primary/50" />
        </div>
      </motion.div>
    </section>
  );
}
