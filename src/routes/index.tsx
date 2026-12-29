import type { CSSProperties } from "react";
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";
import flightCSS from "../styles/imported-flight.css?raw";
import { readerCovers } from "../lib/reader-covers";
import { useBookFlight } from "../lib/use-book-flight";
import { useCoverBand } from "../lib/use-cover-band";
import catalogueManifest from "../../public/catalogue-data/manifest.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Fresh Teacher’s Bookshop, Kampala | School books, novels and stationery online" }, { name: "description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:title", content: "Fresh Teacher’s Bookshop, Kampala | School books, novels and stationery online" }, { property: "og:description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {

  const coversRef = useCoverBand();
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}"}</style>
      <a className="sr overflow-hidden w-px [clip-path:inset(50%)]" href="#main">Skip to the shop</a>
      <header className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(11,31,75,0.1)_0px_1px] sticky top-0 z-30 [view-transition-name:hd]">
        <div className="in top items-center gap-[clamp(10px,2vw,28px)] mx-auto max-w-[1320px]">
          <a className="min-h-[44px]" aria-label="Fresh Teacher’s Bookshop, home" href="/">
            <img src="/fresh-teacher-bookshop.svg" alt="Fresh Teacher’s Bookshop" width="140" height="44" />
          </a>
          <form className="sf flex-1 mx-auto max-w-[640px] relative" role="search" action="/shop" method="get">
            <input className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white h-[48px] w-full" id="q" name="q" type="search" placeholder="Search" aria-label="Search the shop" autoComplete="off" defaultValue="" />
            <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(11,31,75,0.5)_0px_24px_60px_-16px] max-h-[70vh] overflow-x-hidden overflow-y-auto z-5" id="sug" hidden />
          </form>
        </div>
        <nav className="dp" aria-label="Departments">
          <div className="in gap-[4px] mx-auto max-w-[1320px] overflow-x-auto [scrollbar-width:none]">
            <Link className="flex-none font-medium" to="/shop/nursery" search={{ page: 1 }}>Nursery</Link>
            <Link className="flex-none font-medium" to="/shop/primary" search={{ page: 1 }}>Primary</Link>
            <Link className="flex-none font-medium" to="/shop/secondary" search={{ page: 1 }}>O' Level</Link>
            <Link className="flex-none font-medium" to="/shop/alevel" search={{ page: 1 }}>A' Level</Link>
            <Link className="flex-none font-medium" to="/shop/university" search={{ page: 1 }}>University and law</Link>
            <Link className="flex-none font-medium" to="/shop/stories" search={{ page: 1 }}>Stories and novels</Link>
            <Link className="flex-none font-medium" to="/shop/reference" search={{ page: 1 }}>Dictionaries and atlases</Link>
            <Link className="flex-none font-medium" to="/shop/stationery" search={{ page: 1 }}>Stationery and more</Link>
            <Link className="flex-none font-medium" to="/shop/faith" search={{ page: 1 }}>Bibles and faith</Link>
            <Link className="flex-none font-medium" to="/shop/more" search={{ page: 1 }}>More finds</Link>
          </div>
        </nav>
      </header>
      <main id="main">
        <BookshopHero />
        <ImportedSectionWhichClassAreYou />
        <section className="in quick-searches mx-auto max-w-[1320px]" aria-labelledby="quick-search-title">
          <h2 id="quick-search-title">Quick searches</h2>
          <div className="quick-search-links">
            {["MK", "Kobta", "Past papers", "Luganda", "Atlas", "Dictionary"].map(q => <Link key={q} to="/shop" search={{ q, page: 1 }}>{q}</Link>)}
          </div>
        </section>
        <ImportedSectionWalkTheShelves />
        <div ref={coversRef} data-testid="book-cover-band" className="dr bg-(--r) gap-[18px] overflow-clip py-[34px]" aria-hidden="true">
          <div className="gap-[18px] w-max" id="d0" data-cover-row="">
            {readerCovers.map(book => <img key={book.slug} data-src={book.url} alt="" loading="lazy" decoding="async" width="160" height="220" style={{ objectFit: "contain" }} />)}
          </div>
          <div className="gap-[18px] ml-[-1000px] w-max" id="d1" data-cover-row="">
            {[...readerCovers].reverse().map(book => <img key={book.slug} data-src={book.url} alt="" loading="lazy" decoding="async" width="160" height="220" style={{ objectFit: "contain" }} />)}
          </div>
        </div>
        <DeliverySection />
        <section className="sec in mx-auto max-w-[1320px]">
          <div className="hd2 items-end flex-wrap gap-y-[10px] gap-x-[24px] justify-between">
            <h2>Before you ask</h2>
            <Link className="font-semibold min-h-[44px]" to="/help">All help</Link>
          </div>
          <details>
            <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">Do you deliver?</summary>
            <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Yes. Checkout covers Uganda, Kenya, Tanzania, Rwanda and Burundi. For anywhere else, send your list on WhatsApp and we will quote you.</p>
          </details>
          <details>
            <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">What if I cannot find an item?</summary>
            <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Send us the name on WhatsApp 0750 687 790. We check, tell you the price, and arrange delivery or pickup once you agree.</p>
          </details>
          <details>
            <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">Do you have revision guides and past papers?</summary>
            <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Yes, for PLE, UCE and UACE. Tell us the level, subject and years you need.</p>
          </details>
          <details>
            <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">Do you sell novels and African literature?</summary>
            <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Yes, by African and international authors, along with readers in many Ugandan languages.</p>
          </details>
          <details>
            <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">Can I collect from the shop?</summary>
            <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Yes. We are at Golden Years House, Shop 692, Ground Floor, Kanyanya, Kitara.</p>
          </details>
        </section>
      </main>
      <BookshopFooter />
      <div className="sr overflow-hidden w-px [clip-path:inset(50%)]" id="say" role="status" aria-live="polite" />
    </>
  );
}

function ImportedHeroHeading({ flying }: { flying: boolean }) {
  return <>
        <h1 className="text-[clamp(34px,5.4vw,60px)]" aria-label="Fresh Teacher’s Bookshop">
          <span className="wn items-end gap-[clamp(3px,0.5vw,8px)] h-[clamp(118px,min(19vw,22vh),250px)] justify-center max-w-full px-[clamp(4px,1.4vw,22px)] w-max" aria-hidden="true">
            <i className="[box-shadow:rgba(255,255,255,0.467)_8px_0px_10px_-8px_inset,rgba(0,0,0,0.467)_-10px_0px_12px_-9px_inset] not-italic place-items-center" style={{ "--i": "0", "--h": "100%", "--c": "var(--v)", "--t": "#fff" } as CSSProperties}>
              <b className="text-[clamp(38px,min(9.2vw,11vh),124px)] font-black tracking-[-0.03em] leading-none">F</b>
            </i>
            <i className="[box-shadow:rgba(255,255,255,0.467)_8px_0px_10px_-8px_inset,rgba(0,0,0,0.467)_-10px_0px_12px_-9px_inset] not-italic place-items-center" style={{ "--i": "1", "--h": "86%", "--c": "var(--r)", "--t": "#fff" } as CSSProperties}>
              <b className="text-[clamp(38px,min(9.2vw,11vh),124px)] font-black tracking-[-0.03em] leading-none">R</b>
            </i>
            <i className="[box-shadow:rgba(255,255,255,0.467)_8px_0px_10px_-8px_inset,rgba(0,0,0,0.467)_-10px_0px_12px_-9px_inset] not-italic place-items-center" style={{ "--i": "2", "--h": "95%", "--c": "var(--n)", "--t": "#fff" } as CSSProperties}>
              <b className="text-[clamp(38px,min(9.2vw,11vh),124px)] font-black tracking-[-0.03em] leading-none">E</b>
            </i>
            <i className="[box-shadow:rgba(255,255,255,0.467)_8px_0px_10px_-8px_inset,rgba(0,0,0,0.467)_-10px_0px_12px_-9px_inset] not-italic place-items-center" style={{ "--i": "3", "--h": "82%", "--c": "var(--p)", "--t": "var(--n)" } as CSSProperties}>
              <b className="text-[clamp(38px,min(9.2vw,11vh),124px)] font-black tracking-[-0.03em] leading-none">S</b>
            </i>
            <i className="[box-shadow:rgba(255,255,255,0.467)_8px_0px_10px_-8px_inset,rgba(0,0,0,0.467)_-10px_0px_12px_-9px_inset] not-italic place-items-center" style={{ "--i": "4", "--h": "98%", "--c": "#087A5B", "--t": "#fff" } as CSSProperties}>
              <b className="text-[clamp(38px,min(9.2vw,11vh),124px)] font-black tracking-[-0.03em] leading-none">H</b>
            </i>
          </span>
          <span className="sh text-[clamp(38px,min(7vw,7.6vh),88px)] tracking-[-0.04em] leading-none mt-[clamp(8px,1.4vh,16px)]" aria-hidden="true">Teacher’s Bookshop</span>
        </h1>
        <p className="text-[clamp(16px,1.5vw,19px)] mt-[14px] mr-auto mb-0 ml-auto max-w-[72ch] text-balance">East Africa’s school bookshop. {catalogueManifest.total.toLocaleString("en-UG")} books and supplies, delivered to your door.</p>
        <div className="go gap-[12px] justify-center mt-[22px]">
          <a className="btn [@media(max-width:680px)]:flex-auto [@media(max-width:680px)]:whitespace-nowrap" href="#class">Pick your class</a>
        </div>
        <div className="tip mt-[14px] mr-0 mb-[-22px] ml-0 relative z-3">
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--r) text-[18px] font-semibold py-[9px] px-[20px]">{flying ? "Scroll, and watch it open" : "Tap a book to see its price"}</span>
        </div>

  </>;
}

const shelfBooks = [
  {
    "label": "MK Junior Literacy Pupil’s Book 1 by Kakembo Lucy, UGX 18,500. Open",
    "title": "MK Junior Literacy Pupil’s Book 1",
    "price": "UGX 18,500",
    "src": "/site-assets/d246214720b11914.avif"
  },
  {
    "label": "MK Primary English Pupil’s Book 5, UGX 24,500. Open",
    "title": "MK Primary English Pupil’s Book 5",
    "price": "UGX 24,500",
    "src": "/site-assets/a02068bb7d7bb7d9.avif"
  },
  {
    "label": "Cambridge Advanced Learner’s Dictionary, UGX 65,000. Open",
    "title": "Cambridge Advanced Learner’s Dictionary",
    "price": "UGX 65,000",
    "src": "/site-assets/80aafe8009c9f83f.avif"
  },
  {
    "label": "Kobta junior workbook english - P2, UGX 16,000. Open",
    "title": "Kobta junior workbook english - P2",
    "price": "UGX 16,000",
    "src": "/site-assets/abb9fa0ff082d47c.avif"
  },
  {
    "label": "Longman Active Study Dictionary, UGX 55,000. Open",
    "title": "Longman Active Study Dictionary",
    "price": "UGX 55,000",
    "src": "/site-assets/0d9b0dbc6c7b0f4d.avif"
  },
  {
    "label": "MK Integrated Primary Science Pupil’s Book 4 by MK Primary Science Panel, UGX 27,000. Open",
    "title": "MK Integrated Primary Science Pupil’s Book 4",
    "price": "UGX 27,000",
    "src": "/site-assets/f54a2006990c868c.avif"
  },
  {
    "label": "Longhorn Integrated Science Pupil’s Book 6, UGX 25,000. Open",
    "title": "Longhorn Integrated Science Pupil’s Book 6",
    "price": "UGX 25,000",
    "src": "/site-assets/93648d45a78c21fa.avif"
  },
  {
    "label": "MK Primary Mathematics Pupil’s Book 6 (Competence Based), UGX 27,000. Open",
    "title": "MK Primary Mathematics Pupil’s Book 6 (Competence Based)",
    "price": "UGX 27,000",
    "src": "/site-assets/9560e6cdddff8e02.avif"
  }
];

function BookshopHero() {
  const [openBook, setOpenBook] = useState<string | null>(null);
  const { heroRef, flightRef, active, paused, togglePaused } = useBookFlight();
  return (
    <>
    <style>{flightCSS}</style>
    <section ref={heroRef} data-flight-active={active} className="hero bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--y) overflow-clip relative">
      <div className="in mx-auto max-w-[1320px] text-center">
        <ImportedHeroHeading flying={false} />
        <div className="items-end gap-[clamp(12px,1.9vw,26px)] justify-center [perspective:1500px]" id="shelf">
          {shelfBooks.map((book, index) => <button key={book.src} className={"bk aspect-[0.74/1] flex-none relative" + (openBook === book.label ? " open" : "")} type="button" aria-expanded={openBook === book.label} onClick={() => setOpenBook(open => open === book.label ? null : book.label)} aria-label={book.label}>
            <span className="pg">{book.title}<b className="text-[15px] mt-auto">{book.price}</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp" />
            <span className="cvr"><img src={book.src} alt="" width="160" height="220" fetchPriority={index === 0 ? "high" : "auto"} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></span>
          </button>)}
        </div>
      </div>
      <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) [box-shadow:rgb(122,114,240)_0px_-6px_inset] h-[26px] relative z-1" />
    </section>
    <section ref={flightRef} id="fl3" data-paused={paused} className={active ? "fl3 go3" : "fl3"} aria-label="The shop in one book">
      <div className="fp">
        <div className="flight-tools">
          <a href="#class">Browse now ↓</a>
          <button type="button" onClick={togglePaused} aria-pressed={paused}>{paused ? "Resume animation" : "Pause animation"}</button>
        </div>
        <div className="fc fc1" id="fc1"><div className="in mx-auto max-w-[1320px] text-center"><ImportedHeroHeading flying /></div></div>
        <canvas aria-hidden="true" />
        <div className="fc fc2"><h2>and the whole shop flies out</h2></div>
        <div className="fc fc3" aria-hidden="true" />
        <span className="ft" hidden />
        <output data-flight-stats="" hidden className="flight-stats">Measuring animation…</output>
      </div>
    </section>
    </>
  );
}

function ImportedSectionWhichClassAreYou() {
  return (
    <section className="sec in mx-auto max-w-[1320px]" id="class">
      <div className="hd2 items-end flex-wrap gap-y-[10px] gap-x-[24px] justify-between">
        <h2>Which class are you buying for?</h2>
        <Link className="font-semibold min-h-[44px]" to="/shop" search={{ page: 1 }}>Browse everything</Link>
      </div>
      <div className="lad items-end [@media(max-width:760px)]:grid-cols-[repeat(5,1fr)]">
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "0", "--c": "#FFC629", "--t": "#0B1F4B" } as CSSProperties} to="/shop/nursery" search={{ class: "Baby", page: 1 }}>Baby</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "1", "--c": "#FFC629", "--t": "#0B1F4B" } as CSSProperties} to="/shop/nursery" search={{ class: "Middle", page: 1 }}>Middle</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "2", "--c": "#FFC629", "--t": "#0B1F4B" } as CSSProperties} to="/shop/nursery" search={{ class: "Top", page: 1 }}>Top</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "3", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P1", page: 1 }}>P1</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "4", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P2", page: 1 }}>P2</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "5", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P3", page: 1 }}>P3</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "6", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P4", page: 1 }}>P4</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "7", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P5", page: 1 }}>P5</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "8", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P6", page: 1 }}>P6</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "9", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P7", page: 1 }}>P7</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "10", "--c": "#E3173E", "--t": "#fff" } as CSSProperties} to="/shop/secondary" search={{ class: "S1", page: 1 }}>S1</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "11", "--c": "#E3173E", "--t": "#fff" } as CSSProperties} to="/shop/secondary" search={{ class: "S2", page: 1 }}>S2</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "12", "--c": "#E3173E", "--t": "#fff" } as CSSProperties} to="/shop/secondary" search={{ class: "S3", page: 1 }}>S3</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "13", "--c": "#E3173E", "--t": "#fff" } as CSSProperties} to="/shop/secondary" search={{ class: "S4", page: 1 }}>S4</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "14", "--c": "#0B1F4B", "--t": "#fff" } as CSSProperties} to="/shop/alevel" search={{ page: 1 }}>S5–6</Link>
      </div>
      <div className="lk flex-wrap font-medium gap-y-[8px] gap-x-[24px] mt-[18px]">
        <Link to="/shop/nursery" search={{ page: 1 }}><i className="mr-[8px] [vertical-align:-1px]" style={{ "--c": "#FFC629" } as CSSProperties} />Nursery</Link>
        <Link to="/shop/primary" search={{ page: 1 }}><i className="mr-[8px] [vertical-align:-1px]" style={{ "--c": "#5148E0" } as CSSProperties} />Primary</Link>
        <Link to="/shop/secondary" search={{ page: 1 }}><i className="mr-[8px] [vertical-align:-1px]" style={{ "--c": "#E3173E" } as CSSProperties} />O' Level</Link>
        <Link to="/shop/alevel" search={{ page: 1 }}><i className="mr-[8px] [vertical-align:-1px]" style={{ "--c": "#0B1F4B" } as CSSProperties} />A' Level</Link>
      </div>
    </section>
  );
}

function ImportedSectionWalkTheShelves() {
  return (
    <section className="sec in mx-auto max-w-[1320px]">
      <div className="hd2 items-end flex-wrap gap-y-[10px] gap-x-[24px] justify-between">
        <h2>Walk the shelves</h2>
      </div>
      <div className="dg gap-[clamp(10px,1.3vw,18px)] grid-cols-12">
        <Link className="flex-col overflow-hidden" style={{ "--c": "#FFC629", "--t": "#0B1F4B" } as CSSProperties} to="/shop/nursery" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Nursery</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Baby, Middle and Top Class. {catalogueManifest.collections["department/nursery"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Primary</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">P1 to P7 and PLE revision. {catalogueManifest.collections["department/primary"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#E3173E", "--t": "#fff" } as CSSProperties} to="/shop/secondary" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">O' Level</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">S1 to S4 and UCE. {catalogueManifest.collections["department/secondary"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#0B1F4B", "--t": "#fff" } as CSSProperties} to="/shop/alevel" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">A' Level</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">S5, S6 and UACE. {catalogueManifest.collections["department/alevel"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#087A5B", "--t": "#fff" } as CSSProperties} to="/shop/university" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">University and law</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Medicine, nursing, law and more. {catalogueManifest.collections["department/university"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#FFB8D2", "--t": "#0B1F4B" } as CSSProperties} to="/shop/stories" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Stories and novels</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Readers, novels and plays in many languages. {catalogueManifest.collections["department/stories"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#0E7FA8", "--t": "#fff" } as CSSProperties} to="/shop/reference" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Dictionaries and atlases</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Dictionaries, atlases, maps and globes. {catalogueManifest.collections["department/reference"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#FF7A3D", "--t": "#0B1F4B" } as CSSProperties} to="/shop/stationery" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Stationery and more</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Pens, paper, art, games and office supplies. {catalogueManifest.collections["department/stationery"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#7A2E8E", "--t": "#fff" } as CSSProperties} to="/shop/faith" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Bibles and faith</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Bibles, Quran and hymn books. {catalogueManifest.collections["department/faith"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#DCD8FF", "--t": "#0B1F4B" } as CSSProperties} to="/shop/more" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">More finds</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Everything else on the shelves. {catalogueManifest.collections["department/more"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
      </div>
    </section>
  );
}

function DeliverySection() {
  return (
    <section className="mp sec bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n)">
      <div className="in items-center gap-[clamp(20px,5vw,70px)] mx-auto max-w-[1320px]">
        <div>
          <h2>From Fresh Teacher’s Bookshop to your doorstep.</h2>
          <p style={{ maxWidth: "42ch" }}>Further away? Send your list and we will quote shipping before you pay.</p>
          <a className="btn w" href="https://wa.me/256750687790?text=Hello%20Fresh%20Teacher%E2%80%99s%20Bookshop%2C%20please%20quote%20shipping%20to%3A%20">Ask for a shipping quote</a>
        </div>
        <svg className="h-auto overflow-visible w-full" viewBox="0 0 660 480" role="img" aria-label="Routes from Kampala to Mbale, Gulu, Masaka and Fortportal">
          <g>
            <path className="rt fill-none" d="M253.30370370370363,97.52380952380953 Q367.847619047619 43.7316402116402 448.02962962962965,166.24761904761905" />
            <circle r="8" fill="#FFB8D2">
              <animateMotion {...({ dur: "3.4s", repeatCount: "indefinite", path: "M253.30370370370363,97.52380952380953 Q367.847619047619 43.7316402116402 448.02962962962965,166.24761904761905" } as any)} />
            </circle>
            <circle cx="448.02962962962965" cy="166.24761904761905" r="9" fill="#fff" />
            <text className="fill-white" x="462.02962962962965" y="172.24761904761905">Mbale</text>
          </g>
          <g>
            <path className="rt fill-none" d="M253.30370370370363,97.52380952380953 Q482.0603174603175 119.63703703703695 561.0074074074075,397.1428571428571" />
            <circle r="8" fill="#FFB8D2">
              <animateMotion {...({ dur: "4s", repeatCount: "indefinite", path: "M253.30370370370363,97.52380952380953 Q482.0603174603175 119.63703703703695 561.0074074074075,397.1428571428571" } as any)} />
            </circle>
            <circle cx="561.0074074074075" cy="397.1428571428571" r="9" fill="#fff" />
            <text className="fill-white" x="451.0074074074075" y="433.1428571428571">Gulu</text>
          </g>
          <g>
            <path className="rt fill-none" d="M253.30370370370363,97.52380952380953 Q219.5322751322751 85.20761904761906 137.5703703703703,193.90476190476193" />
            <circle r="8" fill="#FFB8D2">
              <animateMotion {...({ dur: "4.6s", repeatCount: "indefinite", path: "M253.30370370370363,97.52380952380953 Q219.5322751322751 85.20761904761906 137.5703703703703,193.90476190476193" } as any)} />
            </circle>
            <circle cx="137.5703703703703" cy="193.90476190476193" r="9" fill="#fff" />
            <text className="fill-white" x="61.57037037037031" y="199.90476190476193">Masaka</text>
          </g>
          <g>
            <path className="rt fill-none" d="M253.30370370370363,97.52380952380953 Q218.4391534391534 103.917671957672 105.4222222222222,253.82857142857145" />
            <circle r="8" fill="#FFB8D2">
              <animateMotion {...({ dur: "5.199999999999999s", repeatCount: "indefinite", path: "M253.30370370370363,97.52380952380953 Q218.4391534391534 103.917671957672 105.4222222222222,253.82857142857145" } as any)} />
            </circle>
            <circle cx="105.4222222222222" cy="253.82857142857145" r="9" fill="#fff" />
            <text className="fill-white" x="57.4222222222222" y="287.8285714285714">Fortportal</text>
          </g>
          <circle cx="253.30370370370363" cy="97.52380952380953" r="17" fill="#E3173E" stroke="#fff" strokeWidth="5" />
          <text className="fill-white" style={{ fontSize: "28px" }} x="209.30370370370363" y="67.52380952380953">Kampala</text>
        </svg>
      </div>
    </section>
  );
}

function BookshopFooter() {
  return (
    <footer className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n)">
      <div className="sh2 bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--y) overflow-clip pt-[46px]" aria-hidden="true">
        <div className="items-end gap-[5px] h-[150px] justify-center">
          <i className="flex-none" style={{ "--w": "20px", "--h": "78px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "27px", "--h": "115px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "34px", "--h": "90px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "24px", "--h": "127px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "31px", "--h": "102px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "21px", "--h": "139px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "28px", "--h": "114px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "35px", "--h": "89px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "25px", "--h": "126px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "32px", "--h": "101px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "22px", "--h": "138px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "29px", "--h": "113px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "36px", "--h": "88px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "26px", "--h": "125px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "33px", "--h": "100px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "23px", "--h": "137px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "30px", "--h": "112px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "20px", "--h": "87px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "27px", "--h": "124px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "34px", "--h": "99px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "24px", "--h": "136px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "31px", "--h": "111px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "21px", "--h": "86px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "28px", "--h": "123px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "35px", "--h": "98px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "25px", "--h": "135px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "32px", "--h": "110px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "22px", "--h": "85px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "29px", "--h": "122px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "36px", "--h": "97px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "26px", "--h": "134px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "33px", "--h": "109px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "23px", "--h": "84px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "30px", "--h": "121px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "20px", "--h": "96px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "27px", "--h": "133px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "34px", "--h": "108px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "24px", "--h": "83px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "31px", "--h": "120px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "21px", "--h": "95px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "28px", "--h": "132px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "35px", "--h": "107px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "25px", "--h": "82px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "32px", "--h": "119px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "22px", "--h": "94px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "29px", "--h": "131px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "36px", "--h": "106px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "26px", "--h": "81px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "33px", "--h": "118px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "23px", "--h": "93px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "30px", "--h": "130px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "20px", "--h": "105px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "27px", "--h": "80px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "34px", "--h": "117px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "24px", "--h": "92px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "31px", "--h": "129px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "21px", "--h": "104px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "28px", "--h": "79px", "--c": "#E3173E" } as CSSProperties} />
        </div>
      </div>
      <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) [box-shadow:rgb(122,114,240)_0px_-6px_inset] h-[26px] relative z-1" />
      <div className="in ft gap-y-[36px] gap-x-[clamp(24px,4vw,64px)] mx-auto max-w-[1320px]">
        <div>
          <h3 className="text-[18px]">Find the shop</h3>
          <p>Golden Years House<br />Shop 692, Ground Floor<br />Kanyanya, Kitara</p>
          <a className="btn w mt-[4px] mr-[8px] mb-[8px] ml-0" href={"https://maps.app.goo.gl/ob9jN8dMyBq1ET7j6"}>Open the map</a>
        </div>
        <div>
          <h3 className="text-[18px]">Opening hours</h3>
          <div id="hrs">
            <div className="hr gap-[10px] justify-between py-[7px] px-[12px]">
              <span>Monday to Friday</span>
              <span>9 am to 9 pm</span>
            </div>
            <div className="hr t bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--y) font-semibold gap-[10px] justify-between py-[7px] px-[12px]">
              <span>Saturday</span>
              <span>10 am to 8 pm</span>
            </div>
            <div className="hr gap-[10px] justify-between py-[7px] px-[12px]">
              <span>Sunday</span>
              <span>10 am to 6 pm</span>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-[18px]">Good to know</h3>
          <ul className="list-none m-0 p-0">
            <li>
              <a href="/help">Help and delivery</a>
            </li>
            <li>
              <a href="/shipping-returns">Shipping and returns</a>
            </li>
            <li>
              <a href="/about">About the shop</a>
            </li>
            <li>
              <a href="/blog">Blog</a>
            </li>
            <li>
              <a href="/terms-conditions">Terms</a>
            </li>
            <li>
              <a href="/privacy-policy">Privacy</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
