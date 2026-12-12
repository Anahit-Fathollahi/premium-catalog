"use client";

import Link from "next/link";
import { useWishlistStore } from "@/stores/wishlist-store";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/types/product";
import { useEffect, useState } from "react";

export default function WishlistPage() {
  const ids = useWishlistStore((state) => state.ids);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("https://dummyjson.com/products?limit=100")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load wishlist");
        return response.json();
      })
      .then((data: { products: Product[] }) => {
        if (active) setProducts(data.products.filter((product) => ids.includes(product.id)));
      })
      .catch(() => { if (active) setProducts([]); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [ids]);

  return (
    <main className="container-shell min-h-[60vh] py-12 sm:py-16">
      <p className="eyebrow">Saved for later</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">Your wishlist</h1>
      {loading ? <p className="mt-10 text-sm text-muted">Loading saved items...</p> :
        products.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-stone-300 px-6 py-16 text-center">
            <p className="text-lg font-medium">No saved finds yet.</p>
            <p className="mt-2 text-sm text-muted">Tap the heart on anything that catches your eye.</p>
            <Link href="/" className="button-dark mt-6 inline-flex">Explore collection</Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
    </main>
  );
}
