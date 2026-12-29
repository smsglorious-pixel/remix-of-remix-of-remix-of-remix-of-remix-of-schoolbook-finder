import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { createCatalogueReader } from "./catalogue-reader";

export interface ImportedProduct {
  slug: string;
  name: string;
  price: number;
  description: string;
  department: string;
  class: string;
  subject: string;
  brand: string;
  images: { url: string; width: number; height: number }[];
  options: { name: string; choices: string[] }[];
  inStock: boolean;
}

export const catalogueSearch = z.object({
  class: z.string().optional(), subject: z.string().optional(),
  sort: z.string().optional(), q: z.string().optional(),
  page: z.coerce.number().default(1).catch(1),
});
export type CatalogueSearch = z.infer<typeof catalogueSearch>;

export const departmentNames: Record<string, string> = {
  nursery: "Nursery", primary: "Primary", secondary: "O' Level",
  alevel: "A' Level", university: "University and law", stories: "Stories and novels",
  reference: "Dictionaries and atlases", stationery: "Stationery and more",
  faith: "Bibles and faith", more: "More finds",
};
export const money = (price: number) => `UGX ${Math.round(price).toLocaleString("en-US")}`;

export function jacketStyle(slug: string) {
  let hash = 7;
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  const colours = [
    ["#FFC629", "#0B1F4B", "#E3173E"], ["#5148E0", "#fff", "#FFC629"],
    ["#E3173E", "#fff", "#FFB8D2"], ["#0B1F4B", "#fff", "#FFC629"],
    ["#087A5B", "#fff", "#FFC629"], ["#FFB8D2", "#0B1F4B", "#E3173E"],
    ["#0E7FA8", "#fff", "#FFC629"], ["#FF7A3D", "#0B1F4B", "#fff"],
  ];
  const palette = colours[hash % colours.length] ?? colours[0]!;
  return { background: palette[0]!, text: palette[1]!, accent: palette[2]!, pattern: (hash >>> 4) % 5 };
}

export function selectCatalogue(products: ImportedProduct[], search: CatalogueSearch) {
  const query = (search.q ?? "").toLowerCase().trim().split(/\s+/).filter(Boolean);
  const items = products.filter(product =>
    (!search.class || product.class === search.class) &&
    (!search.subject || product.subject === search.subject) &&
    query.every(word => `${product.name} ${product.brand} ${product.subject}`.toLowerCase().includes(word)),
  );
  if (search.sort === "low") items.sort((a, b) => a.price - b.price);
  if (search.sort === "high") items.sort((a, b) => b.price - a.price);
  if (search.sort === "az") items.sort((a, b) => a.name.localeCompare(b.name));
  const pages = Math.max(1, Math.ceil(items.length / 36));
  const page = Math.max(1, Math.min(pages, Math.floor(search.page) || 1));
  return { total: items.length, pages, page, products: items.slice((page - 1) * 36, page * 36) };
}

export function bookPageQuery(department: "all" | "nursery" | "primary" | "secondary" | "alevel" | "university" | "stories" | "reference" | "stationery" | "faith" | "more", search: CatalogueSearch) {
  return queryOptions({ queryKey: ["book-page", department, search], queryFn: ({ client, signal }) => createCatalogueReader(client).browseBooks(department, search, signal), staleTime: 5 * 60_000, gcTime: 2 * 60_000 });
}
export function bookDetailQuery(key: string) {
  return queryOptions({ queryKey: ["book-detail", key], queryFn: ({ client }) => createCatalogueReader(client).findBook(key), staleTime: 5 * 60_000, gcTime: 2 * 60_000 });
}