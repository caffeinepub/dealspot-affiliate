import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Star } from "lucide-react";
import type { ProductItem } from "../data/products";

interface ProductCardProps {
  product: ProductItem;
  featured?: boolean;
  markerPrefix: string;
  index: number;
}

export function ProductCard({
  product,
  featured = false,
  markerPrefix,
  index,
}: ProductCardProps) {
  const handleOpen = () => {
    window.open(product.affiliateLink, "_blank", "noopener,noreferrer");
  };

  return (
    <article
      data-ocid={`${markerPrefix}.item.${index}`}
      className={`group bg-card rounded-2xl overflow-hidden card-hover cursor-pointer flex flex-col ${
        featured ? "featured-glow" : "shadow-card"
      }`}
    >
      <button
        type="button"
        className="relative overflow-hidden bg-muted w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={handleOpen}
        aria-label={`View deal for ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {featured && (
          <span className="featured-badge absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full">
            ★ Featured
          </span>
        )}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
      </button>

      <div className="flex flex-col flex-1 p-4 gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-foreground text-base leading-snug line-clamp-2 flex-1">
            {product.name}
          </h3>
          <Badge className="price-badge border-0 text-xs font-semibold whitespace-nowrap shrink-0">
            {product.price}
          </Badge>
        </div>

        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="flex items-center gap-1 text-amber-500">
          <Star className="w-4 h-4 fill-current" />
          <span className="text-sm font-medium text-foreground">
            {product.rating.toFixed(1)}
          </span>
        </div>

        <a
          href={product.affiliateLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            type="button"
            className="gradient-cta text-primary-foreground border-0 w-full mt-auto font-semibold rounded-xl gap-2 hover:opacity-90 transition-opacity"
          >
            View Deal
            <ExternalLink className="w-4 h-4" />
          </Button>
        </a>
      </div>
    </article>
  );
}
