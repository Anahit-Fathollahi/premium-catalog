"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCartStore } from "@/stores/cart-store";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const subtotal = items.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  return (
    <main className="container-shell min-h-[60vh] py-12 sm:py-16">
      <p className="eyebrow">Your selection</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">Shopping bag</h1>
      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-stone-300 px-6 py-16 text-center">
          <p className="text-lg font-medium">Your bag is taking a little break.</p>
          <p className="mt-2 text-sm text-muted">Discover something you love and it will appear here.</p>
          <Link href="/" className="button-dark mt-6 inline-flex">Explore collection</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
          <div className="divide-y divide-stone-200">
            {items.map((line) => (
              <div key={line.product.id} className="flex gap-4 py-5 first:pt-0">
                <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-stone-100">
                  <Image src={line.product.thumbnail} alt={line.product.title} fill sizes="96px" className="object-contain p-2" />
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={`/products/${line.product.id}`} className="font-medium hover:underline">{line.product.title}</Link>
                  <p className="mt-1 text-sm text-muted">{formatPrice(line.product.price)}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <button aria-label="Decrease quantity" onClick={() => setQuantity(line.product.id, line.quantity - 1)} className="grid size-8 place-items-center rounded-full border border-stone-200"><Minus size={13} /></button>
                    <span className="w-4 text-center text-sm">{line.quantity}</span>
                    <button aria-label="Increase quantity" onClick={() => setQuantity(line.product.id, line.quantity + 1)} className="grid size-8 place-items-center rounded-full border border-stone-200"><Plus size={13} /></button>
                    <button onClick={() => removeItem(line.product.id)} className="ml-2 text-muted hover:text-red-600" aria-label="Remove item"><Trash2 size={16} /></button>
                  </div>
                </div>
                <p className="text-sm font-semibold">{formatPrice(line.product.price * line.quantity)}</p>
              </div>
            ))}
          </div>
          <aside className="h-fit rounded-3xl bg-stone-100 p-6">
            <h2 className="text-lg font-medium">Order summary</h2>
            <div className="mt-6 flex justify-between text-sm text-muted"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="mt-3 flex justify-between text-sm text-muted"><span>Shipping</span><span>Calculated at checkout</span></div>
            <div className="my-5 border-t border-stone-300" />
            <div className="flex justify-between font-semibold"><span>Total</span><span>{formatPrice(subtotal)}</span></div>
            <p className="mt-4 text-xs leading-5 text-muted">This portfolio demo does not process payments or create real orders.</p>
            <button disabled className="button-dark mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 opacity-50">Checkout unavailable <ArrowRight size={16} /></button>
          </aside>
        </div>
      )}
    </main>
  );
}
