"use client";

import { useCollection, useCollectionActions } from "@shopify/hydrogen/react";

import { PRIMARY_PILL } from "@/components/ui/page-cards";

// Filtered-to-nothing vs. genuinely empty collection (or search miss).
export function EmptyResults({ query }: { query?: string }) {
  const hasFilters = useCollection((state) => state.filters.length > 0);
  const actions = useCollectionActions();
  if (hasFilters) {
    return (
      <div className="grid justify-items-center gap-4 py-10 text-center">
        <h2 className="text-2xl">No products match your filters</h2>
        <button
          className={`${PRIMARY_PILL} cursor-pointer font-medium`}
          onClick={() => actions.setFilters([])}
          type="button"
        >
          Clear filters
        </button>
      </div>
    );
  }
  return (
    <div className="py-10 text-center">
      <h2 className="mb-2 text-2xl">No products found</h2>
      <p className="text-muted-foreground">
        {query ? `We couldn't find any products matching "${query}"` : "No products available"}
      </p>
    </div>
  );
}
