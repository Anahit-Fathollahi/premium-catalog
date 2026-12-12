"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import type { Product } from "@/types/product";
import { useCartStore } from "@/stores/cart-store";

export function AddToCart({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  function handleAdd() {
    addItem(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <button onClick={handleAdd} className="button-dark flex w-full items-center justify-center gap-2 sm:w-auto">
      {added ? <Check size={17} /> : <ShoppingBag size={17} />}
      {added ? "Added to bag" : "Add to bag"}
    </button>
  );
}
