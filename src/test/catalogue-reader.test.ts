import { QueryClient } from "@tanstack/react-query";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createCatalogueReader } from "../lib/catalogue-reader";
import { searchCatalogue } from "../lib/catalogue-search.functions";
import type { BookSummary } from "../lib/catalogue-shards";

vi.mock("../lib/catalogue-search.functions", () => ({ searchCatalogue: vi.fn() }));

const book: BookSummary = { id: "a", slug: "a", title: "Primary Mathematics", thumbnail: "", price: null, priceStatus: "ask", currency: "UGX", stockStatus: "NOT_CONFIRMED", classIds: ["p7"], departments: ["primary"], subject: "Mathematics", legacy: false };
const clients: QueryClient[] = [];
function reader(files: Record<string, unknown>) {
  const fetcher = vi.fn(async (url: string) => new Response(JSON.stringify(files[url] ?? null), { status: url in files ? 200 : 404, headers: { "Content-Type": "application/json" } }));
  vi.stubGlobal("fetch", fetcher);
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  clients.push(client);
  return { ...createCatalogueReader(client), fetcher };
}
afterEach(() => { clients.forEach(client => client.clear()); clients.length = 0; vi.unstubAllGlobals(); vi.mocked(searchCatalogue).mockReset(); });
describe("Direct public catalog loading", () => {
  it("reads only the requested browse page and reuses the visitor cache", async () => {
    const page = { items: [book], total: 25, page: 2, totalPages: 2 };
    const r = reader({ "/catalogue-data/browse/all/2.json": page });
    expect(await r.browseBooks("all", { page: 2 })).toEqual(page);
    await r.browseBooks("all", { page: 2 });
    expect(r.fetcher.mock.calls.map(call => call[0])).toEqual(["/catalogue-data/browse/all/2.json"]);
  });
  it("uses one Cloud page for filtered searches without downloading indexes", async () => {
    const page = { items: [book], total: 1, page: 1, totalPages: 1 };
    vi.mocked(searchCatalogue).mockResolvedValue(page);
    const r = reader({});
    expect(await r.browseBooks("primary", { class: "P.7", q: "Mathematics" })).toEqual(page);
    expect(searchCatalogue).toHaveBeenCalledWith({ data: { department: "primary", class: "P.7", q: "Mathematics", page: 1 } });
    expect(r.fetcher).not.toHaveBeenCalled();
  });
  it("uses a single bounded search for all departments and forwards cancellation", async () => {
    vi.mocked(searchCatalogue).mockResolvedValue({ items: [book], total: 25, page: 1, totalPages: 2 });
    const r = reader({});
    const controller = new AbortController();
    expect((await r.browseBooks("all", { q: "Mathematics" }, controller.signal)).items).toEqual([book]);
    expect(searchCatalogue).toHaveBeenCalledExactlyOnceWith({ signal: controller.signal, data: { department: "all", q: "Mathematics", page: 1 } });
    expect(r.fetcher).not.toHaveBeenCalled();
  });
  it("reports search failures rather than returning an empty catalogue", async () => {
    vi.mocked(searchCatalogue).mockRejectedValue(new Error("Search unavailable"));
    await expect(reader({}).browseBooks("all", { q: "Mathematics" })).rejects.toThrow("Search unavailable");
  });
  it("does not disguise a missing browse shard as an empty shop", async () => {
    await expect(reader({}).browseBooks("all", {})).rejects.toThrow("catalog page");
  });
  it("looks up details using only the matching lookup and detail shards", async () => {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("a"));
    const prefix = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("").slice(0, 3);
    const detail = { ...book, description: "A book", author: "", images: [], sources: [], options: [] };
    const r = reader({ [`/catalogue-data/lookup/${prefix}.json`]: { a: ["abc", "a"] }, "/catalogue-data/books/abc.json": { a: detail } });
    expect(await r.findBook("a")).toEqual(detail);
    expect(r.fetcher).toHaveBeenCalledTimes(2);
    expect(await r.findBook("../bad")).toBeNull();
    expect(r.fetcher).toHaveBeenCalledTimes(2);
  });
});
