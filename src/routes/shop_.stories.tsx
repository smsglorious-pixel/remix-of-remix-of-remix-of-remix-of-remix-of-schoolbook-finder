import { useSuspenseQuery } from "@tanstack/react-query";
import { bookPageQuery, catalogueSearch, jacketStyle } from "../lib/imported-catalogue";
import { bookPrice } from "../lib/catalogue-shards";
import type { CSSProperties } from "react";
import { Suspense } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { readerCovers, readerEnquiry } from "../lib/reader-covers";
import capturedCSS from "../styles/pages/shop.stories.css?raw";

export const Route = createFileRoute("/shop_/stories")({
  // Public JSON shards are loaded directly by the browser, including first visits.
  ssr: false,
  validateSearch: catalogueSearch,
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) => { void context.queryClient.prefetchQuery(bookPageQuery("stories", deps)); },
  errorComponent: () => <main><h1>Unable to load the shop</h1><p>Please refresh to try again.</p></main>,
  notFoundComponent: () => <main><h1>Shop not found</h1><Link to="/shop">Browse all books</Link></main>,
  head: () => ({ meta: [{ title: "Stories and novels | Fresh Teacher’s Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:title", content: "Stories and novels | Fresh Teacher’s Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}"}</style>
      <a className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" href="#main">Skip to the shop</a>
      <main id="main"><ImportedSectionStoriesAndNovels />
        <div className="in mx-auto max-w-[1320px] px-(--in)">
        <section id="fresh-readers" className="py-[40px]" aria-labelledby="reader-heading">
          <h2 id="reader-heading">Fresh Readers</h2>
          <p>Explore all 25 book covers. Ask us to confirm the price and availability of your chosen edition.</p>
          <div data-testid="reader-gallery" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))", gap: "24px" }}>
            {readerCovers.map(book => <article key={book.slug} id={`reader-${book.slug}`} style={{ minWidth: 0, scrollMarginTop: "180px" }}>
              <a href={readerEnquiry(book.title)} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${book.title}`}>
                <img src={book.url} alt={`${book.title} book cover`} width={book.width} height={book.height} loading="lazy" style={{ width: "100%", height: "auto", aspectRatio: "8 / 11", objectFit: "contain", background: "var(--n)", borderRadius: "8px" }} />
              </a>
              <h3 style={{ fontSize: "18px", margin: "12px 0 8px" }}>{book.title}</h3>
              <a href={readerEnquiry(book.title)} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>Ask about this book →</a>
            </article>)}
          </div>
        </section>
          <div className="ct items-center flex-wrap font-semibold gap-[12px] justify-between mb-[26px]">
            <Suspense fallback={<span role="status">Loading books…</span>}>
              <CatalogTotal />
            </Suspense>
            <label>Sort by <select className="bg-white min-h-[46px] px-[16px]" value={search.sort ?? ""} onChange={event => void navigate({ to: ".", search: { ...search, sort: event.target.value || undefined, page: 1 } })}><option value="">Our order</option><option value="low">Lowest price</option><option value="high">Highest price</option><option value="az">A to Z</option></select></label>
          </div>
          <Suspense fallback={<CatalogGridSkeleton />}>
            <CatalogItems />
          </Suspense>
          <div style={{ height: "clamp(48px, 7vw, 96px)" }} />
        </div>
      </main>
      <div className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" id="say" role="status" aria-live="polite" />
    </>
  );
}


function CatalogTotal() {
  const search = Route.useSearch();
  const { data: catalog } = useSuspenseQuery(bookPageQuery("stories", search));
  return <span>{catalog.total.toLocaleString("en-US")} items</span>;
}

function CatalogItems() {
  const search = Route.useSearch();
  const { data: catalog } = useSuspenseQuery(bookPageQuery("stories", search));
  return <>
    <div className="grid gap-y-[clamp(22px,3vw,38px)] gap-x-[clamp(14px,2vw,28px)] grid-cols-[repeat(auto-fill,minmax(min(200px,45%),1fr))]" data-testid="catalog-grid">
      {catalog.items.map((book, index) => {
        const jacket = jacketStyle(book.id);
        return <article key={book.id} className="card flex-col">
          <Link className="cl" to="/product-page/$bookId" params={{ bookId: book.legacy ? book.slug : book.id }}>
            <span className="cv ph flex items-center justify-center mx-auto overflow-hidden" style={{ aspectRatio: "3 / 4", background: book.thumbnail ? "white" : jacket.background, color: jacket.text }}>
              {book.thumbnail ? <img src={book.thumbnail} alt={book.title} width={240} height={320} loading={index < 2 ? "eager" : "lazy"} decoding="async" className="max-h-full max-w-full object-contain" /> : <span className="p-[16px] text-[20px] font-extrabold text-center">{book.title}</span>}
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium">{book.title}</h3>
          </Link>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold">{bookPrice(book)}</span>
            <Link className="add min-h-[44px] inline-flex items-center" to="/product-page/$bookId" params={{ bookId: book.legacy ? book.slug : book.id }}>{book.price === null ? "Enquire" : "View"}</Link>
          </div>
        </article>;
      })}
    </div>
    {catalog.items.length === 0 && <p>No books match these filters. <Link from="/shop/stories" to="." search={{ page: 1 }}>Clear filters</Link></p>}
    <nav className="pn items-center flex-wrap font-semibold gap-[12px] justify-center mt-[54px]" aria-label="Pages">
      {catalog.page > 1 && <Link className="btn" from="/shop/stories" to="." search={{ ...search, page: catalog.page - 1 }}>Previous</Link>}
      <span>Page {catalog.page} of {catalog.totalPages}</span>
      {catalog.page < catalog.totalPages && <Link className="btn" from="/shop/stories" to="." search={{ ...search, page: catalog.page + 1 }}>Next</Link>}
    </nav>
  </>;
}

function CatalogGridSkeleton() {
  return <div className="grid gap-y-[clamp(22px,3vw,38px)] gap-x-[clamp(14px,2vw,28px)] grid-cols-[repeat(auto-fill,minmax(min(200px,45%),1fr))]" data-testid="catalog-loading" aria-hidden="true">
    {Array.from({ length: 8 }, (_, index) => <article key={index} className="card flex-col">
      <span className="cv ph block mx-auto" style={{ aspectRatio: "3 / 4", background: "rgba(11, 31, 75, 0.08)" }} />
      <span className="block h-[16px] w-full" style={{ background: "rgba(11, 31, 75, 0.10)" }} />
      <span className="block h-[16px] w-[65%]" style={{ background: "rgba(11, 31, 75, 0.10)" }} />
    </article>)}
  </div>;
}

function ImportedSectionStoriesAndNovels() {
  return (
    <section className="lh bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--c) overflow-clip py-[clamp(28px,4.4vw,60px)] relative" style={{ "--c": "#FFB8D2", "--t": "#0B1F4B" } as CSSProperties}>
      <div className="in mx-auto max-w-[1320px] px-(--in)">
        <h1 className="text-[clamp(34px,5.4vw,60px)]">Stories and novels</h1>
        <p className="text-[18px]">Readers, novels and plays in many languages</p>
      </div>
      <i className="items-end gap-[7px]" aria-hidden="true">
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "60px", "--o": "0.9", "--d": "0ms" } as CSSProperties} />
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "96px", "--o": "0.5", "--d": "60ms" } as CSSProperties} />
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "78px", "--o": "0.75", "--d": "120ms" } as CSSProperties} />
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "128px", "--o": "0.35", "--d": "180ms" } as CSSProperties} />
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "88px", "--o": "0.9", "--d": "240ms" } as CSSProperties} />
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "112px", "--o": "0.5", "--d": "300ms" } as CSSProperties} />
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "70px", "--o": "0.75", "--d": "360ms" } as CSSProperties} />
      </i>
    </section>
  );
}

