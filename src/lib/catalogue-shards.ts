export interface BookSummary {
  id: string; slug: string; title: string; thumbnail: string; price: number | null;
  priceStatus: "priced" | "ask"; currency: string; stockStatus: string;
  classIds: string[]; departments: string[]; subject: string; legacy: boolean;
  author?: string;
}
export interface BookDetail extends BookSummary {
  author: string; description: string; images: { url: string; width: number; height: number }[];
  options: { name: string; choices: string[] }[];
  sources: { seller: string; sourceUrl: string }[];
}
export interface BookPage { items: BookSummary[]; total: number; page: number; totalPages: number }
export interface BookFilter { q?: string | undefined; class?: string | undefined; subject?: string | undefined; sort?: string | undefined; page?: number | undefined }
export const departments = ["nursery", "primary", "secondary", "alevel", "university", "stories", "reference", "stationery", "faith", "more"];
export function matchesBook(book: BookSummary, filter: BookFilter) {
  const words = (filter.q ?? "").toLowerCase().trim().split(/\s+/).filter(Boolean);
  return (!filter.class || book.classIds.includes(filter.class.toLowerCase().replace(/[.\s]/g, ""))) &&
    (!filter.subject || book.subject === filter.subject) &&
    words.every(word => `${book.title} ${book.author ?? ""} ${book.subject}`.toLowerCase().includes(word));
}
export function compareBooks(a: BookSummary, b: BookSummary, sort?: string) {
  if (sort === "low" || sort === "high") {
    if (a.price === null && b.price !== null) return 1;
    if (a.price !== null && b.price === null) return -1;
    const difference = (a.price ?? 0) - (b.price ?? 0);
    if (difference) return sort === "high" ? -difference : difference;
  }
  return a.title.localeCompare(b.title) || a.id.localeCompare(b.id);
}
export const bookPrice = (book: Pick<BookSummary, "price" | "currency">) => book.price === null ? "Ask for price" : `${book.currency} ${Math.round(book.price).toLocaleString("en-US")}`;