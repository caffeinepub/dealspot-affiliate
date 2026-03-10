import { Input } from "@/components/ui/input";
import { PackageSearch, Search, X } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import type { ProductItem } from "../data/products";
import { ProductCard } from "./ProductCard";

interface ProductRecommendationsProps {
  products: ProductItem[];
}

export function ProductRecommendations({
  products,
}: ProductRecommendationsProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return products;
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [products, query]);

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Top Picks for You
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Our editors&#39; hand-selected favorites across every category.
          </p>
        </motion.div>

        <motion.div
          className="max-w-lg mx-auto mb-10 relative"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            data-ocid="search.search_input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="pl-12 pr-12 py-6 text-base rounded-2xl border-border bg-card shadow-card focus-visible:ring-primary/30"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear search"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </motion.div>

        {filtered.length === 0 ? (
          <motion.div
            data-ocid="search.empty_state"
            className="text-center py-20 flex flex-col items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <PackageSearch className="w-16 h-16 text-muted-foreground/40" />
            <p className="text-xl font-semibold text-muted-foreground">
              No products found
            </p>
            <p className="text-muted-foreground/70 text-sm">
              Try a different search term
            </p>
          </motion.div>
        ) : (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.08 } },
              hidden: {},
            }}
          >
            {filtered.map((product, i) => (
              <motion.div
                key={product.name}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
              >
                <ProductCard
                  product={product}
                  markerPrefix="recommendations"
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
