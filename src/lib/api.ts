import {
  ProductSchema,
  ProductsResponseSchema,
  type Product,
} from "@/types/product";

const API_BASE = "https://dummyjson.com";

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_BASE}/products?limit=100`, {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error(`Products request failed (${response.status})`);
  }

  const payload: unknown = await response.json();
  return ProductsResponseSchema.parse(payload).products;
}

export async function getProduct(id: string): Promise<Product | null> {
  if (!/^[1-9]\d*$/.test(id)) return null;

  const response = await fetch(`${API_BASE}/products/${encodeURIComponent(id)}`, {
    next: { revalidate: 300 },
  });

  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Product request failed (${response.status})`);
  }

  const payload: unknown = await response.json();
  return ProductSchema.parse(payload);
}

export async function getCategories(): Promise<string[]> {
  const response = await fetch(`${API_BASE}/products/category-list`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) throw new Error("Could not load product categories");
  const payload: unknown = await response.json();
  return Array.isArray(payload)
    ? payload.filter((item): item is string => typeof item === "string")
    : [];
}
