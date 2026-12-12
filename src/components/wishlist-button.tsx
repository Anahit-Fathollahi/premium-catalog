"use client";

import { Heart } from "lucide-react";
import { useWishlistStore } from "@/stores/wishlist-store";

export function WishlistButton({ id }: { id: number }) {
  const saved = useWishlistStore((state) => state.ids.includes(id));
  const toggle = useWishlistStore((state) => state.toggle);
  return (
    <button onClick={() => toggle(id)} aria-pressed={saved} className="button-light flex items-center justify-center gap-2">
      <Heart size={17} className={saved ? "fill-accent text-accent" : ""} />
      {saved ? "Saved" : "Save"}
    </button>
  );
}
