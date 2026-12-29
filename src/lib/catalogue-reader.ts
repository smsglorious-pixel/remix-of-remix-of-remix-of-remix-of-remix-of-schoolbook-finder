import type { QueryClient } from "@tanstack/react-query";
import { searchCatalogue } from "./catalogue-search.functions";
import type { BookDetail, BookFilter, BookPage } from "./catalogue-shards";

// Relative URLs are fetched only by browser loaders (catalog routes disable SSR).
// QueryClient owns a bounded, per-visitor cache; there is no global catalog cache.
export async function fetchCatalogueAsset<T>(path: string, signal?: AbortSignal): Promise<T | null> {
  const response = await fetch(`/catalogue-data/${path}.json`, { headers: { Accept: "application/json" }, ...(signal ? { signal } : {}) });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("The catalog could not be loaded. Please try again.");
  try {
    return await response.json() as T;
  } catch {
    throw new Error("The catalog could not be loaded. Please try again.");
  }
}

export function createCatalogueReader(client: QueryClient) {
  const asset = <T>(path: string) => client.ensureQueryData<T | null>({
    queryKey: ["catalogue-asset", path],
    queryFn: ({ signal }) => fetchCatalogueAsset<T>(path, signal),
    staleTime: Infinity,
    gcTime: 5 * 60_000,
  });
  async function browseBooks(department: string, filter: BookFilter, signal?: AbortSignal): Promise<BookPage> {
    const key = department === "all" ? "all" : `department/${department}`;
    const requested = Math.max(1, Math.floor(Number.isFinite(filter.page) ? filter.page! : 1));
    if (!filter.q?.trim() && !filter.class && !filter.subject && !filter.sort) {
      // A page shard already contains its total and page count: no manifest request.
      let page = requested;
      let result = await asset<BookPage>(`browse/${key}/${page}`);
      if (!result && requested > 1) {
        // Only out-of-range URLs need an extra read to recover the last page.
        const first = await asset<BookPage>(`browse/${key}/1`);
        if (!first) throw new Error("The catalog page could not be loaded. Please try again.");
        page = Math.min(requested, first.totalPages);
        result = page === 1 ? first : await asset<BookPage>(`browse/${key}/${page}`);
      }
      if (!result) throw new Error("The catalog page could not be loaded. Please try again.");
      return result;
    }
    return searchCatalogue({ ...(signal ? { signal } : {}), data: {
      department: department as Parameters<typeof searchCatalogue>[0]["data"]["department"],
      ...(filter.q ? { q: filter.q.slice(0, 256) } : {}),
      ...(filter.class ? { class: filter.class.slice(0, 80) } : {}),
      ...(filter.subject ? { subject: filter.subject.slice(0, 160) } : {}),
      ...(filter.sort ? { sort: filter.sort.slice(0, 20) } : {}), page: Math.min(requested, 1_000_000),
    } });
  }

  async function findBook(key: string): Promise<BookDetail | null> {
    if (!/^[a-z0-9][a-z0-9-]*$/.test(key)) return null;
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
    const prefix = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("").slice(0, 3);
    const lookup = await asset<Record<string, [string, string]>>(`lookup/${prefix}`);
    const location = lookup?.[key];
    if (!location) return null;
    const details = await asset<Record<string, BookDetail>>(`books/${location[0]}`);
    return details?.[location[1]] ?? null;
  }
  return { browseBooks, findBook };
}
