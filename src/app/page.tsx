import type { Metadata } from "next";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { getCategories, getProducts } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
import { ProductToolbar } from "@/components/product-toolbar";
import type { Product } from "@/types/product";

export const metadata: Metadata = {
  title: "Discover",
  description: "Browse the latest finds in the atelier collection.",
};

type SearchParams = Promise<{ q?: string; category?: string; sort?: string; page?: string }>;

function filterAndSort(products: Product[], params: { q: string; category: string; sort: string }) {
  let result = products;
  if (params.q) {
    const query = params.q.toLowerCase();
    result = result.filter((product) =>
      `${product.title} ${product.description} ${product.category} ${product.brand ?? ""}`
        .toLowerCase()
        .includes(query),
    );
  }
  if (params.category) result = result.filter((product) => product.category === params.category);

  return [...result].sort((a, b) => {
    switch (params.sort) {
      case "price-asc": return a.price - b.price;
      case "price-desc": return b.price - a.price;
      case "rating": return b.rating - a.rating;
      case "title": return a.title.localeCompare(b.title);
      default: return b.rating - a.rating;
    }
  });
}

export default async function HomePage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const category = params.category ?? "";
  const sort = params.sort ?? "";
  const currentPage = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);
  const pageSize = 12;
  const [allProducts, categories] = await Promise.all([getProducts(), getCategories()]);
  const filteredProducts = filterAndSort(allProducts, { q: query, category, sort });
  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const safePage = Math.min(currentPage, pageCount);
  const products = filteredProducts.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <main>
      <section className="container-shell pt-12 sm:pt-20">
        <div className="hero-panel relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-12 sm:py-16">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-700">
              <Sparkles size={13} /> The everyday edit
            </p>
            <h1 className="max-w-xl text-4xl font-medium leading-[1.08] tracking-[-0.055em] text-ink sm:text-6xl">
              Good things, <span className="font-serif italic text-accent">well</span> chosen.
            </h1>
            <p className="mt-5 max-w-md text-sm leading-7 text-zinc-600 sm:text-base">
              A considered collection of useful objects and little upgrades for everyday life.
            </p>
            <Link href="#collection" className="button-dark mt-8 inline-flex items-center gap-2">
              Explore collection <ArrowDownRight size={16} />
            </Link>
          </div>
          <div className="hero-orb absolute -right-12 -top-16 hidden size-[26rem] rounded-full border-[1px] border-white/60 lg:block" />
          <div className="hero-orb absolute -right-2 top-10 hidden size-[19rem] rounded-full border-[1px] border-white/60 lg:block" />
          <span className="absolute bottom-8 right-12 hidden text-xs uppercase tracking-[0.3em] text-zinc-500 lg:block">Curated for living</span>
        </div>
      </section>

      <section id="collection" className="container-shell scroll-mt-28 py-16 sm:py-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Explore the edit</p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight">The collection</h2>
          </div>
          <p className="hidden text-sm text-muted sm:block">{filteredProducts.length} thoughtfully selected items</p>
        </div>
        <ProductToolbar query={query} category={category} sort={sort} categories={categories} />
        {products.length === 0 ? (
          <div className="my-12 rounded-3xl border border-dashed border-stone-300 px-6 py-16 text-center">
            <p className="text-lg font-medium">Nothing found just yet.</p>
            <p className="mt-2 text-sm text-muted">Try another search or clear your filters.</p>
            <Link href="/" className="button-dark mt-6 inline-flex">Clear filters</Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
        <div className="mt-12 flex justify-center">
          <div className="flex flex-col items-center gap-4">
            <p className="text-xs text-muted">Page {safePage} of {pageCount} · Product data provided by DummyJSON</p>
            {pageCount > 1 && (
              <nav aria-label="Product pages" className="flex items-center gap-2">
                {safePage > 1 && <Link className="button-light" href={`/?${new URLSearchParams({ ...(query ? { q: query } : {}), ...(category ? { category } : {}), ...(sort ? { sort } : {}), page: String(safePage - 1) }).toString()}#collection`}>Previous</Link>}
                {safePage < pageCount && <Link className="button-dark" href={`/?${new URLSearchParams({ ...(query ? { q: query } : {}), ...(category ? { category } : {}), ...(sort ? { sort } : {}), page: String(safePage + 1) }).toString()}#collection`}>Next</Link>}
              </nav>
            )}
          </div>
        </div>
      </section>
      <section className="container-shell pb-8">
        <div className="flex flex-col justify-between gap-5 rounded-3xl bg-ink px-7 py-9 text-white sm:flex-row sm:items-center sm:px-10">
          <div>
            <p className="eyebrow !text-stone-400">A little inspiration</p>
            <h2 className="mt-2 text-2xl font-medium tracking-tight">Find your next favourite.</h2>
          </div>
          <Link href="#collection" className="inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-white">
            Browse all finds <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
