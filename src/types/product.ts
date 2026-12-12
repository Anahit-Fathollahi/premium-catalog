import { z } from "zod";

export const ProductSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  price: z.number(),
  discountPercentage: z.number().optional().default(0),
  rating: z.number().optional().default(0),
  stock: z.number().optional().default(0),
  brand: z.string().optional(),
  thumbnail: z.string().url(),
  images: z.array(z.string().url()).optional().default([]),
});

export type Product = z.infer<typeof ProductSchema>;

export const ProductsResponseSchema = z.object({
  products: z.array(ProductSchema),
  total: z.number(),
  skip: z.number(),
  limit: z.number(),
});
