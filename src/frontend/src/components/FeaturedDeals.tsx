import { Zap } from "lucide-react";
import { motion } from "motion/react";
import type { ProductItem } from "../data/products";
import { ProductCard } from "./ProductCard";

interface FeaturedDealsProps {
  products: ProductItem[];
}

export function FeaturedDeals({ products }: FeaturedDealsProps) {
  return (
    <section
      id="featured"
      className="py-20"
      style={{ background: "oklch(0.97 0.025 280)" }}
    >
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 featured-badge px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Zap className="w-4 h-4" />
            Limited Time Offers
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Featured Deals
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Exclusive picks with the deepest discounts — grab them before
            they're gone.
          </p>
        </motion.div>

        {products.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">
            No featured deals right now. Check back soon!
          </p>
        ) : (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
              hidden: {},
            }}
          >
            {products.map((product, i) => (
              <motion.div
                key={product.name}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
              >
                <ProductCard
                  product={product}
                  featured={true}
                  markerPrefix="featured"
                  index={i + 1}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
