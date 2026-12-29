import type { CSSProperties } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/product-page.arrow-register.css?raw";

export const Route = createFileRoute("/product-page_/arrow-register")({
  beforeLoad: () => {
    throw redirect({ to: "/product-page/$bookId", params: { bookId: "winners-arrow-register" }, statusCode: 301 });
  },
  head: () => ({ meta: [{ title: "Arrow Register | Fresh Teacher’s Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:title", content: "Arrow Register | Fresh Teacher’s Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {

  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}"}</style>
      <a className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" href="#main">Skip to the shop</a>
      <header className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(11,31,75,0.1)_0px_1px] sticky top-0 z-30 [view-transition-name:hd]">
        <div className="in top items-center gap-[clamp(10px,2vw,28px)] mx-auto max-w-[1320px] px-(--in)">
          <a className="min-h-[44px]" aria-label="Fresh Teacher’s Bookshop, home" href="/">
            <img src="/fresh-teacher-bookshop.svg" alt="Fresh Teacher’s Bookshop" width="140" height="44" />
          </a>
          <form className="sf flex-1 mx-auto max-w-[640px] relative" role="search" action="/shop" method="get">
            <input className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white h-[48px] w-full" id="q" name="q" type="search" placeholder="Search" aria-label="Search the shop" autoComplete="off" defaultValue="" />
            <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(11,31,75,0.5)_0px_24px_60px_-16px] max-h-[70vh] overflow-x-hidden overflow-y-auto z-5" id="sug" hidden />
          </form>
        </div>
        <nav className="dp" aria-label="Departments">
          <div className="in gap-[4px] mx-auto max-w-[1320px] overflow-x-auto px-(--in) [scrollbar-width:none]">
            <a className="flex-none font-medium" href="/shop/nursery">Nursery</a>
            <a className="flex-none font-medium" href="/shop/primary">Primary</a>
            <a className="flex-none font-medium" href="/shop/secondary">Secondary, O level</a>
            <a className="flex-none font-medium" href="/shop/alevel">A level</a>
            <a className="flex-none font-medium" href="/shop/university">University and law</a>
            <a className="flex-none font-medium" href="/shop/stories">Stories and novels</a>
            <a className="flex-none font-medium" href="/shop/reference">Dictionaries and atlases</a>
            <a className="flex-none font-medium" aria-current="page" href="/shop/stationery">Stationery and more</a>
            <a className="flex-none font-medium" href="/shop/faith">Bibles and faith</a>
            <a className="flex-none font-medium" href="/shop/more">More finds</a>
          </div>
        </nav>
      </header>
      <main id="main">
        <ImportedArticleArrowRegister />
        <div className="stk [@media(max-width:860px)]:items-center [@media(max-width:860px)]:bg-none [@media(max-width:860px)]:[background-position:0%_0%] [@media(max-width:860px)]:[background-size:auto_auto] [@media(max-width:860px)]:[background-repeat:repeat] [@media(max-width:860px)]:[background-origin:padding-box] [@media(max-width:860px)]:[background-clip:border-box] [@media(max-width:860px)]:[background-attachment:scroll] [@media(max-width:860px)]:bg-white [@media(max-width:860px)]:[box-shadow:rgba(11,31,75,0.35)_0px_-10px_30px_-12px] [@media(max-width:860px)]:gap-[14px] [@media(max-width:860px)]:top-auto [@media(max-width:860px)]:right-0 [@media(max-width:860px)]:bottom-0 [@media(max-width:860px)]:left-0 [@media(max-width:860px)]:justify-between [@media(max-width:860px)]:pt-[10px] [@media(max-width:860px)]:pr-[16px] [@media(max-width:860px)]:pb-[calc(10px_+_env(safe-area-inset-bottom))] [@media(max-width:860px)]:pl-[16px] [@media(max-width:860px)]:fixed [@media(max-width:860px)]:invisible [@media(max-width:860px)]:z-24" id="stk">
          <b className="[@media(max-width:860px)]:text-[21px]" data-p="4000">UGX 4,000</b>
          <button className="btn r" type="button">Add to bag</button>
        </div>
        <ImportedSectionBesideItOnThe />
      </main>
      <ImportedFooterClosedForTheNight />
      <a className="btn wa [box-shadow:rgba(0,0,0,0.533)_0px_10px_24px_-8px] fixed right-[16px] z-25 [@media(width_<=_760px)]:h-[52px] [@media(width_<=_760px)]:w-[52px]" aria-label="Ask on WhatsApp" href="https://wa.me/256701575379?text=Hello%20Fresh%20Teacher%E2%80%99s%20Bookshop%2C%20please%20help%20me%20find%20a%20book." id="wa">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="M4 20l1.4-4.2A8.4 8.4 0 1 1 8.6 19zM8.5 10.5h7M8.5 13.8h4.5" />
        </svg>
        <span>Ask on WhatsApp</span>
      </a>
      <div className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" id="say" role="status" aria-live="polite" />
    </>
  );
}

function ImportedArticleArrowRegister() {
  return (
    <article className="pp min-h-[min(74vh,720px)]">
      <div className="stg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--c) place-items-center relative [perspective:1400px]" style={{ "--c": "color-mix(in srgb,#FF7A3D 34%,#fff)" } as CSSProperties} id="stg">
        <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-transparent justify-center overflow-visible [view-transition-name:jacket]">
          <img className="shadow-none max-h-full max-w-full" src="/site-assets/16dd70ad6950adc9.avif" srcSet="/site-assets/16dd70ad6950adc9.avif 1x, /site-assets/3ec65f7d19048f33.avif 2x" alt="Arrow Register" fetchPriority="high" decoding="async" />
        </span>
      </div>
      <div className="inf self-center max-w-[680px]">
        <p className="crumb text-[15px]"><a href="/">Home</a> / <a href="/shop/stationery">Stationery and more</a></p>
        <h1 className="text-[clamp(28px,3.6vw,46px)]">Arrow Register</h1>
        <span className="pr text-[clamp(30px,3.4vw,42px)] font-extrabold mt-[18px] mr-0 mb-[6px] ml-0 whitespace-nowrap" id="pr" data-p="4000">UGX 4,000</span>
        <p>Hard cover Arrow register by Ken Products. Choose 2, 3 or 4 quire.</p>
        <label className="op font-semibold mt-[14px]" id="bb-customSelect-mvK1x-label">Size<select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white mt-[6px] min-h-[50px] py-0 px-[14px] w-[min(320px,100%)]" defaultValue="2 Quire"><option value="2 Quire">2 Quire</option><option value="3 Quire">3 Quire</option><option value="4 Quire">4 Quire</option></select></label>
        <div className="buy flex-wrap gap-[12px] my-[22px] mx-0">
          <div className="n items-center">
            <button className="h-[52px] w-[50px]" type="button" aria-label="One less">−</button>
            <input className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-transparent text-center w-[44px] [appearance:textfield] [@media(max-width:860px)]:h-[52px]" id="qty" type="number" inputMode="numeric" min="1" max="999" defaultValue="1" aria-label="How many" />
            <button className="h-[52px] w-[50px]" type="button" aria-label="One more">+</button>
          </div>
          <button className="btn r" id="ab" type="button">Add to bag</button>
          <a className="btn wa" href="https://wa.me/256701575379?text=Hello%20Fresh%20Teacher%E2%80%99s%20Bookshop%2C%20I%20am%20looking%20at%20Arrow%20Register%20(UGX%204%2C000).%20https%3A%2F%2Fwww.winnersbookshop.com%2Fproduct-page%2Farrow-register">Ask about it</a>
        </div>
        <p>Delivery UGX 5,000, free from UGX 250,000. Or collect from Shop 692, Freeman Hyper Supermarket.</p>
        <dl className="gap-y-[9px] gap-x-[26px] grid-cols-[max-content_1fr] mt-[26px] mr-0 mb-0 ml-0 pt-[18px]">
          <dt>Publisher or brand</dt>
          <dd className="font-semibold m-0">Ken Products</dd>
          <dt>Shelf</dt>
          <dd className="font-semibold m-0">Stationery and more</dd>
        </dl>
      </div>
    </article>
  );
}

function ImportedSectionBesideItOnThe() {
  return (
    <section className="in sec mx-auto max-w-[1320px] py-[clamp(48px,7vw,96px)] px-(--in)" style={{ overflow: "clip" }}>
      <div className="hd2 items-end flex-wrap gap-y-[10px] gap-x-[24px] justify-between" style={{ marginBottom: "0px" }}>
        <h2>Beside it on the shelf</h2>
        <a className="font-semibold min-h-[44px]" href="/shop/stationery">See them all</a>
      </div>
      <div className="rail gap-[26px] grid-flow-col mx-[calc(var(--in)*-1)] overflow-x-auto pt-[18px] pr-(--in) pb-[24px] pl-(--in) [grid-auto-columns:minmax(168px,210px)] [scroll-snap-type:x_mandatory] [scrollbar-width:thin]" tabIndex={0} aria-label="Similar items">
        <article className="card flex-col" data-s="desk-organizer-a986">
          <a className="cl [perspective:900px]" href="/product-page/desk-organizer-a986">
            <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
              <img className="shadow-none max-h-full max-w-full" src="/site-assets/9932a510aeb67826.avif" srcSet="/site-assets/9932a510aeb67826.avif 1x, /site-assets/330a27e2bc844ba0.avif 2x" alt="Desk Organizer A986" loading="lazy" decoding="async" />
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Desk Organizer A986</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Desk Organizer A986 to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="kw-trio-paper-punch">
          <a className="cl [perspective:900px]" href="/product-page/kw-trio-paper-punch">
            <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
              <img className="shadow-none max-h-full max-w-full" src="/site-assets/ade658c397e4f4e6.avif" srcSet="/site-assets/ade658c397e4f4e6.avif 1x, /site-assets/1483658719267363.avif 2x" alt="KW-triO Paper Punch" loading="lazy" decoding="async" />
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">KW-triO Paper Punch</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="58000">UGX 58,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add KW-triO Paper Punch to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="casio-fx-991es-plus">
          <a className="cl [perspective:900px]" href="/product-page/casio-fx-991es-plus">
            <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
              <img className="shadow-none max-h-full max-w-full" src="/site-assets/acdbd64c8ec2e7a0.avif" srcSet="/site-assets/acdbd64c8ec2e7a0.avif 1x, /site-assets/b6ec7c408b6919b0.avif 2x" alt="Casio FX-991ES Plus" loading="lazy" decoding="async" />
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Casio FX-991ES Plus</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="90000">UGX 90,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Casio FX-991ES Plus to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="picfare-ruled-paper-ream">
          <a className="cl [perspective:900px]" href="/product-page/picfare-ruled-paper-ream">
            <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
              <img className="shadow-none max-h-full max-w-full" src="/site-assets/701b42d8f6e87bba.avif" srcSet="/site-assets/701b42d8f6e87bba.avif 1x, /site-assets/6eb274bb672d3204.avif 2x" alt="Picfare Ruled Paper (Ream)" loading="lazy" decoding="async" />
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Picfare Ruled Paper (Ream)</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Picfare Ruled Paper (Ream) to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="deli-effortless-punch-0143">
          <a className="cl [perspective:900px]" href="/product-page/deli-effortless-punch-0143">
            <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
              <img className="shadow-none max-h-full max-w-full" src="/site-assets/7021a9049d7a0833.avif" srcSet="/site-assets/7021a9049d7a0833.avif 1x, /site-assets/faf397d7e29e373d.avif 2x" alt="Deli Effortless Punch 0143" loading="lazy" decoding="async" />
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Deli Effortless Punch 0143</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Deli Effortless Punch 0143 to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="doms-poster-colours-12-shades">
          <a className="cl [perspective:900px]" href="/product-page/doms-poster-colours-12-shades">
            <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
              <img className="shadow-none max-h-full max-w-full" src="/site-assets/8e54dbf64ea66b2a.avif" srcSet="/site-assets/8e54dbf64ea66b2a.avif 1x, /site-assets/65cbb40f4d7fc7fa.avif 2x" alt="Doms Poster Colours (12 Shades)" loading="lazy" decoding="async" />
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Doms Poster Colours (12 Shades)</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Doms Poster Colours (12 Shades) to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="2025-a4-diaries">
          <a className="cl [perspective:900px]" href="/product-page/2025-a4-diaries">
            <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
              <img className="shadow-none max-h-full max-w-full" src="/site-assets/f4966e17235d09e3.avif" srcSet="/site-assets/f4966e17235d09e3.avif 1x, /site-assets/ce7f4f04eb79dac1.avif 2x" alt="A4 Diary 2027" loading="lazy" decoding="async" />
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">A4 Diary 2027</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add A4 Diary 2027 to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="doms-poster-colors">
          <a className="cl [perspective:900px]" href="/product-page/doms-poster-colors">
            <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
              <img className="shadow-none max-h-full max-w-full" src="/site-assets/1579e61c11cff198.avif" srcSet="/site-assets/1579e61c11cff198.avif 1x, /site-assets/48ff28831495317a.avif 2x" alt="Doms Poster Colours (6 Shades)" loading="lazy" decoding="async" />
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Doms Poster Colours (6 Shades)</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="15000">UGX 15,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Doms Poster Colours (6 Shades) to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="2025-pocket-diaries">
          <a className="cl [perspective:900px]" href="/product-page/2025-pocket-diaries">
            <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
              <img className="shadow-none max-h-full max-w-full" src="/site-assets/e93f0842077080cb.avif" srcSet="/site-assets/e93f0842077080cb.avif 1x, /site-assets/e046b5921ac5a985.avif 2x" alt="Pocket Diary 2027" loading="lazy" decoding="async" />
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Pocket Diary 2027</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="5000">UGX 5,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Pocket Diary 2027 to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="picfare-school-register">
          <a className="cl [perspective:900px]" href="/product-page/picfare-school-register">
            <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
              <img className="shadow-none max-h-full max-w-full" src="/site-assets/9fa19270c29cc9c7.avif" srcSet="/site-assets/9fa19270c29cc9c7.avif 1x, /site-assets/4338a538b8c0f19c.avif 2x" alt="Picfare School Register" loading="lazy" decoding="async" />
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Picfare School Register</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="5000">UGX 5,000</span>
            <a className="add min-h-[44px]" href="/product-page/picfare-school-register">Choose</a>
          </div>
        </article>
        <article className="card flex-col" data-s="fruit-scented-markers-10-pack">
          <a className="cl [perspective:900px]" href="/product-page/fruit-scented-markers-10-pack">
            <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
              <img className="shadow-none max-h-full max-w-full" src="/site-assets/57b3a6abbcd7ba3e.avif" srcSet="/site-assets/57b3a6abbcd7ba3e.avif 1x, /site-assets/05bd212e49f56aac.avif 2x" alt="Fruit Scented Markers (10 Pack)" loading="lazy" decoding="async" />
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Fruit Scented Markers (10 Pack)</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="4000">UGX 4,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Fruit Scented Markers (10 Pack) to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="birthday-card-niece">
          <a className="cl [perspective:900px]" href="/product-page/birthday-card-niece">
            <span className="cv jk tag [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col overflow-hidden pt-[24%] pr-[10%] pb-[10%] pl-[10%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Birthday Card (Niece), drawn jacket">
              <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Birthday Card (Niece)</span>
              <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Hallmark</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Birthday Card (Niece)</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="20000">UGX 20,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Birthday Card (Niece) to bag">Add</button>
          </div>
        </article>
      </div>
    </section>
  );
}

function ImportedFooterClosedForTheNight() {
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
      <div className="in ft gap-y-[36px] gap-x-[clamp(24px,4vw,64px)] mx-auto max-w-[1320px] py-[clamp(40px,6vw,72px)] px-(--in)">
        <div>
          <h2 id="now">Closed for the night</h2>
          <p style={{ marginTop: "12px" }} id="nowp"><span className="dot bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--c) h-[14px] mr-[8px] w-[14px]" style={{ "--c": "#FFB8D2" } as CSSProperties} />Open again at 10 am tomorrow. Leave your list on WhatsApp.</p>
          <a className="btn w mt-[4px] mr-[8px] mb-[8px] ml-0" href="https://wa.me/256701575379">WhatsApp 0701 575 379</a>
          <a className="btn w mt-[4px] mr-[8px] mb-[8px] ml-0" href="tel:+256772575379">Call 0772 575 379</a>
        </div>
        <div>
          <h3 className="text-[18px]">Find the shop</h3>
          <p>Shop 692, Ground Floor<br />Freeman Hyper Supermarket<br />New Taxi Park, Namirembe Road<br />Downtown Kampala, Uganda</p>
          <a className="btn w mt-[4px] mr-[8px] mb-[8px] ml-0" href={"https://www.google.com/maps/search/?api=1&query=Winners+Bookshop+Freeman+Hyper+Supermarket+Kampala"}>Open the map</a>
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
      <div className="in end text-[14px] mx-auto max-w-[1320px] px-(--in) [padding-block:0px_104px]">Fresh Teacher’s Bookshop, Kampala. You pay in Uganda shillings; other currencies are a guide. <a href="https://www.exchangerate-api.com">Rates by Exchange Rate API</a></div>
    </footer>
  );
}
