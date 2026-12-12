import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Star } from "lucide-react";
import { getProduct, getProducts } from "@/lib/api";
import { formatPrice, slugLabel, discountedPrice } from "@/lib/utils";
import { AddToCart } from "@/components/add-to-cart";
import { WishlistButton } from "@/components/wishlist-button";
import { ProductCard } from "@/components/product-card";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return { title: "Product not found" };
  return {
    title: product.title,
    description: product.description,
    openGraph: { title: product.title, description: product.description, images: [product.thumbnail] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const [product, products] = await Promise.all([getProduct(id), getProducts()]);
  if (!product) notFound();

  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
  const gallery = product.images.length ? product.images : [product.thumbnail];

  return (
    <main className="container-shell py-10 sm:py-14">
      <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition hover:text-ink">
        <ArrowLeft size={16} /> Back to collection
      </Link>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="grid grid-cols-2 gap-3">
          {gallery.slice(0, 4).map((image, index) => (
            <div key={`${image}-${index}`} className={`relative aspect-square overflow-hidden rounded-3xl bg-stone-100 ${index === 0 ? "col-span-2" : ""}`}>
              <Image src={image} alt={`${product.title} view ${index + 1}`} fill sizes="(max-width: 1024px) 90vw, 55vw" className="object-contain p-8" priority={index === 0} />
            </div>
          ))}
        </div>
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <p className="eyebrow">{slugLabel(product.category)}</p>
          <h1 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">{product.title}</h1>
          <div className="mt-4 flex items-center gap-2 text-sm text-muted">
            <span className="flex items-center gap-1 text-amber-500"><Star size={15} className="fill-current" /> {product.rating.toFixed(1)}</span>
            <span>·</span><span>{product.stock > 0 ? "In stock" : "Currently unavailable"}</span>
          </div>
          <div className="mt-7 flex items-baseline gap-3">
            <p className="text-2xl font-semibold">{formatPrice(discountedPrice(product.price, product.discountPercentage))}</p>
            {product.discountPercentage > 0 && <p className="text-sm text-muted line-through">{formatPrice(product.price)}</p>}
          </div>
          <p className="mt-7 max-w-lg text-sm leading-7 text-muted">{product.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <AddToCart product={product} />
            <WishlistButton id={product.id} />
          </div>
          <div className="mt-9 space-y-3 border-t border-stone-200 pt-6 text-sm text-muted">
            <p className="flex items-center gap-2"><CheckCircle2 size={16} /> Carefully selected everyday essentials</p>
            <p className="flex items-center gap-2"><CheckCircle2 size={16} /> Secure demo checkout experience is not enabled</p>
          </div>
          <p className="mt-8 text-xs text-muted">Product ID: {product.id}{product.brand ? ` · ${product.brand}` : ""}</p>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-20">
          <p className="eyebrow">Keep exploring</p>
          <h2 className="mb-8 mt-2 text-2xl font-medium">You may also like</h2>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {related.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </section>
      )}
    </main>
  );
}
