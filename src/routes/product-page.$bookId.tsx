import { useSuspenseQuery } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { bookDetailQuery, jacketStyle } from "../lib/imported-catalogue";
import { bookPrice } from "../lib/catalogue-shards";
import type { CSSProperties } from "react";
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/product-page.arrow-register.css?raw";

export const Route = createFileRoute("/product-page/$bookId")({
  // Public JSON shards are loaded directly by the browser, including first visits.
  ssr: false,
  pendingComponent: () => <main aria-busy="true"><p role="status">Loading books…</p></main>,
  loader: async ({ context, params }) => {
    const book = await context.queryClient.ensureQueryData(bookDetailQuery(params.bookId));
    if (!book) throw notFound();
    return { title: book.title, description: book.description.slice(0, 160), thumbnail: book.thumbnail, department: book.departments[0] ?? null };
  },
  errorComponent: () => <main><h1>Unable to load this book</h1><p>Please refresh to try again.</p></main>,
  notFoundComponent: () => <main><h1>Book not found</h1><Link to="/shop">Browse all books</Link></main>,
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.title ?? "Book"} | Fresh Teacher’s Bookshop, Kampala` },
    { name: "description", content: loaderData?.description || "Browse books from Fresh Teacher’s Bookshop, Kampala." },
    { property: "og:title", content: loaderData?.title ?? "Fresh Teacher’s Bookshop" },
    { property: "og:description", content: loaderData?.description || "Browse books from Fresh Teacher’s Bookshop, Kampala." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ...(loaderData?.thumbnail.startsWith("https://") ? [{ property: "og:image", content: loaderData.thumbnail }, { name: "twitter:image", content: loaderData.thumbnail }] : []),
  ] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {
  const { bookId } = Route.useParams();
  const { data: book } = useSuspenseQuery(bookDetailQuery(bookId));
  const [quantity, setQuantity] = useState(1);
  const jacket = jacketStyle(bookId);

  if (!book) return <main><h1>Book not found</h1></main>;
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}"}</style>
      <a className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" href="#main">Skip to the shop</a>
      <main id="main">
        <article className="in imported-book-detail mx-auto max-w-[1320px] px-(--in) py-[48px] gap-[32px]">
          <div className="flex items-center justify-center" style={{ minHeight: "320px", maxHeight: "520px", background: book.thumbnail ? "white" : jacket.background, color: jacket.text }}>
            {book.thumbnail ? <img src={book.thumbnail} alt={book.title} width={360} height={480} fetchPriority="high" decoding="async" className="max-h-[480px] max-w-full object-contain" /> : <span className="p-[32px] text-[32px] font-extrabold">{book.title}</span>}
          </div>
          <div>
            <Link to="/shop">Back to the shop</Link>
            <h1 className="text-[clamp(28px,4vw,48px)] my-[20px]">{book.title}</h1>
            {book.author && <p>{book.author}</p>}
            <p className="pr text-[28px] font-extrabold my-[20px]">{bookPrice(book)}</p>
            {!book.legacy && <p>Price and availability are from the source catalog. Please confirm with the bookshop before ordering.</p>}
            {book.description && <p className="whitespace-pre-line my-[20px]">{book.description}</p>}
            {book.classIds.length > 0 && <p>Classes: {book.classIds.join(", ").toUpperCase()}</p>}
            {book.options.map(option => <label key={option.name} className="block my-[16px]">{option.name}<select className="min-h-[44px] ml-[12px]">{option.choices.map(choice => <option key={choice}>{choice}</option>)}</select></label>)}
            <label className="block my-[16px]">Quantity <input type="number" min="1" max="99" value={quantity} onChange={event => setQuantity(Math.max(1, Math.min(99, Math.floor(Number(event.target.value)) || 1)))} className="min-h-[44px] w-[80px] ml-[12px]" /></label>
            <a className="btn r inline-flex min-h-[48px]" href={`https://wa.me/256750687790?text=${encodeURIComponent(`Hello Fresh Teacher’s Bookshop, ${book.price === null ? "please quote a price for" : "please confirm price and availability for"} ${quantity} copy/copies of ${book.title}.`)}`}>{book.price === null ? "Ask for price on WhatsApp" : "Enquire on WhatsApp"}</a>
          </div>
        </article>
      </main>
      <div className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" id="say" role="status" aria-live="polite" />
    </>
  );
}

