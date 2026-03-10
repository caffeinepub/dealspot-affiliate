import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_KEYS = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];

export function ProductSkeleton() {
  return (
    <div className="bg-card rounded-2xl overflow-hidden shadow-card flex flex-col">
      <Skeleton className="w-full h-52" />
      <div className="p-4 flex flex-col gap-3">
        <div className="flex justify-between gap-2">
          <Skeleton className="h-5 flex-1" />
          <Skeleton className="h-5 w-16" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-10 w-full mt-2" />
      </div>
    </div>
  );
}

export function ProductSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div
      data-ocid="products.loading_state"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {SKELETON_KEYS.slice(0, count).map((key) => (
        <ProductSkeleton key={key} />
      ))}
    </div>
  );
}
