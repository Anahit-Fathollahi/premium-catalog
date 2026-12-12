"use client";

import { useCartStore } from "@/stores/cart-store";

export function CartCount() {
  const count = useCartStore((state) =>
    state.items.reduce((sum, line) => sum + line.quantity, 0),
  );
  return count > 0 ? (
    <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-accent text-[10px] font-semibold text-white">
      {count}
    </span>
  ) : null;
}
