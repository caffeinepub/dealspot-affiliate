import { Heart, ShieldCheck, TrendingDown } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Links",
    description:
      "Every link is manually verified. We only recommend products from reputable sellers and brands.",
  },
  {
    icon: TrendingDown,
    title: "Best Prices",
    description:
      "We track prices across dozens of retailers so you always see the lowest available rate.",
  },
  {
    icon: Heart,
    title: "Curated with Care",
    description:
      "Our team tests and reviews every product before featuring it — no paid placements, ever.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-3xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-6">
            About DealSpot
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-4">
            DealSpot is a curated affiliate marketplace dedicated to helping
            everyday shoppers discover extraordinary products at genuinely great
            prices. We do the legwork — scouring hundreds of retailers, reading
            thousands of reviews, and verifying every link — so you can shop
            with confidence.
          </p>
          <p className="text-muted-foreground text-base leading-relaxed mb-4">
            Founded by a team of avid deal-hunters, DealSpot was born from a
            simple frustration: finding trustworthy product recommendations
            online is hard. Too many sites are flooded with sponsored noise and
            unreliable links. We built something different — a clean, honest,
            beautifully simple place to find what you actually need.
          </p>
          <p className="text-muted-foreground text-base leading-relaxed">
            When you click through our links and make a purchase, we may earn a
            small commission at no extra cost to you. This keeps DealSpot free
            and independent.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.12 } },
            hidden: {},
          }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="text-center p-8 rounded-2xl bg-card shadow-card border border-border hover:shadow-card-hover transition-shadow duration-300"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                style={{ background: "oklch(0.92 0.06 280)" }}
              >
                <feature.icon
                  className="w-7 h-7"
                  style={{ color: "oklch(0.42 0.26 285)" }}
                />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
