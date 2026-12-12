
import Link from "next/link";
import { ShoppingBag, Heart, Sparkles } from "lucide-react";
import { CartCount } from "@/components/cart-count";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-canvas/90 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <span className="grid size-9 place-items-center rounded-full bg-ink text-white">
            <Sparkles size={17} />
          </span>
          atelier<span className="text-accent">.</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-zinc-600 md:flex">
          <Link className="transition hover:text-ink" href="/">
            Discover
          </Link>

          <Link className="transition hover:text-ink" href="/#collection">
            Collection
          </Link>

          <Link className="transition hover:text-ink" href="/wishlist">
            Wishlist
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            aria-label="Wishlist"
            href="/wishlist"
            className="icon-button hidden sm:grid"
          >
            <Heart size={18} />
          </Link>

          <Link
            aria-label="Shopping bag"
            href="/cart"
            className="icon-button relative"
          >
            <ShoppingBag size={18} />
            <CartCount />
          </Link>
        </div>
      </div>
    </header>
  );
}
