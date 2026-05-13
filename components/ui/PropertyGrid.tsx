"use client";

import { useMemo, useState } from "react";
import PropertyCard from "./PropertyCard";
import {
  properties as allProperties,
  categoryLabels,
  type Property,
  type PropertyCategory,
} from "@/lib/properties";
import { cn } from "@/lib/cn";

type Filter = "all" | PropertyCategory;

const filterOrder: Filter[] = ["all", "land", "residential", "commercial", "investment"];

export default function PropertyGrid({
  properties = allProperties,
}: {
  properties?: Property[];
}) {
  const [active, setActive] = useState<Filter>("all");

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      all: properties.length,
      land: 0,
      residential: 0,
      commercial: 0,
      investment: 0,
    };
    properties.forEach((p) => {
      c[p.category]++;
    });
    return c;
  }, [properties]);

  const filtered = useMemo(() => {
    if (active === "all") return properties;
    return properties.filter((p) => p.category === active);
  }, [properties, active]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Property categories"
        className="flex flex-wrap gap-2 sm:gap-3 mb-10 sm:mb-12"
      >
        {filterOrder.map((f) => {
          const isActive = active === f;
          const label = f === "all" ? "All properties" : categoryLabels[f];
          return (
            <button
              key={f}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(f)}
              className={cn(
                "inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-wide",
                "px-4 sm:px-5 py-2.5 rounded-sm border transition-colors duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
                isActive
                  ? "bg-navy text-cream border-navy"
                  : "bg-white text-charcoal border-soft-gray hover:border-navy hover:text-navy"
              )}
            >
              <span>{label}</span>
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded-sm",
                  isActive ? "bg-gold text-navy" : "bg-soft-gray text-charcoal-muted"
                )}
              >
                {counts[f]}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-soft-gray rounded p-12 text-center">
          <p className="text-charcoal-muted">
            No properties in this category yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PropertyCard
              key={p.id}
              title={p.title}
              location={p.location}
              price={p.price}
              type={p.type}
              status={p.status}
              category={p.category}
              bedrooms={p.bedrooms}
              bathrooms={p.bathrooms}
              size={p.size}
              image={p.image}
              href={`/properties/${p.slug}`}
            />
          ))}
        </div>
      )}

      <p className="mt-10 text-sm text-charcoal-muted">
        Showing {filtered.length} of {properties.length} properties.
      </p>
    </div>
  );
}
