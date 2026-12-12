"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import { useWishlistStore } from "@/stores/wishlist-store";

export function ProductCard({ product }: { product: Product }) {
  const isSaved = useWishlistStore((state) => state.ids.includes(product.id));
  const toggle = useWishlistStore((state) => state.toggle);

  return (
    <article className="group">
      <div className="relative overflow-hidden rounded-2xl bg-stone-100">
        <Link href={`/products/${product.id}`} className="block">
          <div className="relative aspect-[4/4.5]">
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
              className="object-contain p-5 transition duration-500 group-hover:scale-105"
            />
          </div>
        </Link>
        {product.discountPercentage > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
        <button
          type="button"
          aria-label={isSaved ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isSaved}
          onClick={() => toggle(product.id)}
          className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/90 transition hover:bg-white"
        >
          <Heart size={17} className={isSaved ? "fill-accent text-accent" : "text-ink"} />
        </button>
      </div>
      <div className="flex items-start justify-between gap-3 pt-4">
        <div className="min-w-0">
          <p className="mb-1 text-[10px] uppercase tracking-[0.16em] text-muted">{product.category}</p>
          <Link href={`/products/${product.id}`} className="line-clamp-1 text-sm font-medium hover:underline">
            {product.title}
          </Link>
          <p className="mt-2 flex items-center gap-1 text-xs text-muted">
            <Star size={12} className="fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
          </p>
        </div>
        <p className="shrink-0 text-sm font-semibold">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
