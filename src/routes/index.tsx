import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";
import flightCSS from "../styles/imported-flight.css?raw";
import atlas from "../assets/winners-book-cover-atlas.asset.json";
import { canRunBookFlight } from "../lib/book-flight";
import catalogueManifest from "../../public/catalogue-data/manifest.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Fresh Teacher’s Bookshop, Kampala | School books, novels and stationery online" }, { name: "description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:title", content: "Fresh Teacher’s Bookshop, Kampala | School books, novels and stationery online" }, { property: "og:description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {

  const coversRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const band = coversRef.current;
    const topRow = band?.querySelector<HTMLElement>("#d0");
    const bottomRow = band?.querySelector<HTMLElement>("#d1");
    if (!band || !topRow || !bottomRow) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (reducedMotion.matches) {
        topRow.style.transform = "none";
        bottomRow.style.transform = "none";
        return;
      }
      const rect = band.getBoundingClientRect();
      const distance = window.innerHeight - rect.top;
      // Original site's opposing, scroll-linked cover movement.
      if (distance > -200 && rect.bottom > -200) {
        topRow.style.transform = `translateX(${-distance * 0.55}px)`;
        bottomRow.style.transform = `translateX(${distance * 0.55}px)`;
      }
    };
    const onScroll = () => {
      if (!reducedMotion.matches && !frame) frame = window.requestAnimationFrame(update);
    };
    // Transformed rows can keep native lazy loading from seeing incoming covers.
    // Load both rows as the band approaches, not on the initial page view.
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      band.querySelectorAll<HTMLImageElement>("img").forEach(image => { image.loading = "eager"; });
      observer.disconnect();
    }, { rootMargin: "600px" });
    observer.observe(band);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    reducedMotion.addEventListener("change", update);
    update();
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);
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
            <Link className="flex-none font-medium" to="/shop/secondary" search={{ page: 1 }}>Secondary, O level</Link>
            <Link className="flex-none font-medium" to="/shop/alevel" search={{ page: 1 }}>A level</Link>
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
        <ImportedSectionWINNERSstartHere />
        <ImportedSectionWhichClassAreYou />
        <ImportedSectionWalkTheShelves />
        <div ref={coversRef} data-testid="book-cover-band" className="dr bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--r) gap-[18px] overflow-clip py-[34px]" aria-hidden="true">
          <div className="gap-[18px] w-max will-change-transform" id="d0">
            <img src="/site-assets/72f6cceebcdadfa4.avif" alt="" loading="lazy" width="170" height="213" />
            <img src="/site-assets/7cfce2a3821779d2.avif" alt="" loading="lazy" width="170" height="209" />
            <img src="/site-assets/d71e7445d91457b1.avif" alt="" loading="lazy" width="139" height="220" />
            <img src="/site-assets/56c2da79add718a2.avif" alt="" loading="lazy" width="170" height="214" />
            <img src="/site-assets/dc4750b06c0f89d6.avif" alt="" loading="lazy" width="149" height="220" />
            <img src="/site-assets/8cf2337806c5f719.avif" alt="" loading="lazy" width="148" height="220" />
            <img src="/site-assets/99dc444e77584f2a.avif" alt="" loading="lazy" width="170" height="127" />
            <img src="/site-assets/0e25b0447d7ded25.avif" alt="" loading="lazy" width="170" height="214" />
            <img src="/site-assets/40b67b3cb3cb5a6c.avif" alt="" loading="lazy" width="154" height="220" />
            <img src="/site-assets/634a53f429c050fe.avif" alt="" loading="lazy" width="170" height="127" />
            <img src="/site-assets/e1c1226882595175.avif" alt="" loading="lazy" width="153" height="220" />
            <img src="/site-assets/de07a9aa3d14256f.avif" alt="" loading="lazy" width="170" height="127" />
            <img src="/site-assets/d241cf2135d92833.avif" alt="" loading="lazy" width="169" height="220" />
            <img src="/site-assets/daf2a03e9af51731.avif" alt="" loading="lazy" width="161" height="220" />
            <img src="/site-assets/dc6b9430ef6312ff.avif" alt="" loading="lazy" width="170" height="209" />
            <img src="/site-assets/941df58061c2e1ae.avif" alt="" loading="lazy" width="161" height="220" />
            <img src="/site-assets/ecd495b43b9ba9e1.avif" alt="" loading="lazy" width="159" height="220" />
            <img src="/site-assets/d081bde7b52ccc0d.avif" alt="" loading="lazy" width="147" height="220" />
            <img src="/site-assets/b82759fed04fabbd.avif" alt="" loading="lazy" width="155" height="219" />
            <img src="/site-assets/72f6cceebcdadfa4.avif" alt="" loading="lazy" width="170" height="213" />
            <img src="/site-assets/e1e66160ab071838.avif" alt="" loading="lazy" width="165" height="220" />
            <img src="/site-assets/561cd8d0f67128b3.avif" alt="" loading="lazy" width="142" height="220" />
          </div>
          <div className="gap-[18px] ml-[-1000px] w-max will-change-transform" id="d1">
            <img src="/site-assets/758d6553fd35045f.avif" alt="" loading="lazy" width="142" height="220" />
            <img src="/site-assets/c57d6b6e0d52dcb5.avif" alt="" loading="lazy" width="170" height="127" />
            <img src="/site-assets/6593c6fa656e3993.avif" alt="" loading="lazy" width="138" height="220" />
            <img src="/site-assets/16ccd587e7599d4a.avif" alt="" loading="lazy" width="142" height="220" />
            <img src="/site-assets/183d1c75cd95cc75.avif" alt="" loading="lazy" width="154" height="220" />
            <img src="/site-assets/3b05e8b0d2c7b0a6.avif" alt="" loading="lazy" width="132" height="220" />
            <img src="/site-assets/c03c463e9f0efee6.avif" alt="" loading="lazy" width="161" height="220" />
            <img src="/site-assets/0d77685ab554e534.avif" alt="" loading="lazy" width="148" height="220" />
            <img src="/site-assets/fca01298263f40e7.avif" alt="" loading="lazy" width="157" height="220" />
            <img src="/site-assets/1fd171fabf247c4b.avif" alt="" loading="lazy" width="141" height="220" />
            <img src="/site-assets/73fc258e61ccfc9f.avif" alt="" loading="lazy" width="170" height="214" />
            <img src="/site-assets/e26ac08790a999a2.avif" alt="" loading="lazy" width="170" height="214" />
            <img src="/site-assets/8884ecb357257074.avif" alt="" loading="lazy" width="155" height="220" />
            <img src="/site-assets/f79389c5204ff75a.avif" alt="" loading="lazy" width="141" height="220" />
            <img src="/site-assets/1873af6995c811f3.avif" alt="" loading="lazy" width="170" height="213" />
            <img src="/site-assets/2091646905d22500.avif" alt="" loading="lazy" width="149" height="220" />
            <img src="/site-assets/49077757ffffd3cd.avif" alt="" loading="lazy" width="166" height="220" />
            <img src="/site-assets/2c6c4fb4ddbec63d.avif" alt="" loading="lazy" width="170" height="170" />
            <img src="/site-assets/22417b95dc7f0e0a.avif" alt="" loading="lazy" width="160" height="220" />
            <img src="/site-assets/6593c6fa656e3993.avif" alt="" loading="lazy" width="138" height="220" />
            <img src="/site-assets/638d3e6fe5ef3c11.avif" alt="" loading="lazy" width="170" height="127" />
            <img src="/site-assets/b82759fed04fabbd.avif" alt="" loading="lazy" width="155" height="219" />
          </div>
        </div>
        <ImportedSectionFromNewTaxiPark />
        <section className="sec in mx-auto max-w-[1320px]">
          <div className="hd2 items-end flex-wrap gap-y-[10px] gap-x-[24px] justify-between">
            <h2>Before you ask</h2>
            <a className="font-semibold min-h-[44px]" href="/help">All help</a>
          </div>
          <details>
            <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">Do you deliver?</summary>
            <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Yes. Checkout covers Uganda, Kenya, Tanzania, Rwanda and Burundi. For anywhere else, send your list on WhatsApp and we will quote you.</p>
          </details>
          <details>
            <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">What if I cannot find an item?</summary>
            <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Send us the name on WhatsApp 0701 575 379. We check, tell you the price, and arrange delivery or pickup once you agree.</p>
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
            <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Yes. We are at Shop 692, Ground Floor, Freeman Hyper Supermarket, New Taxi Park, downtown Kampala.</p>
          </details>
        </section>
      </main>
      <ImportedFooterClosedForTheNight />
      <a className="btn wa [box-shadow:rgba(0,0,0,0.533)_0px_10px_24px_-8px] z-25 [@media(width_<=_760px)]:w-[52px]" aria-label="Ask on WhatsApp" href="https://wa.me/256701575379?text=Hello%20Fresh%20Teacher%E2%80%99s%20Bookshop%2C%20please%20help%20me%20find%20a%20book." id="wa">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="M4 20l1.4-4.2A8.4 8.4 0 1 1 8.6 19zM8.5 10.5h7M8.5 13.8h4.5" />
        </svg>
        <span>Ask on WhatsApp</span>
      </a>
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

function ImportedSectionWINNERSstartHere() {
  const [openBook, setOpenBook] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const flightRef = useRef<HTMLElement | null>(null);
  const controller = useRef<{ start(): void; setPaused(value: boolean): void; dispose(): void } | null>(null);
  useEffect(() => {
    const hero = heroRef.current;
    const section = flightRef.current;
    if (!hero || !section) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
    const allowed = canRunBookFlight({ reducedMotion: motion.matches, saveData: device.connection?.saveData ?? false, effectiveType: device.connection?.effectiveType ?? "", deviceMemory: device.deviceMemory ?? null });
    if (!allowed) return;
    let cancelled = false;
    let removeScroll = () => {};
    const entrances = [...hero.querySelectorAll<HTMLElement>(".bk")].filter(book => book.offsetWidth > 0).map((book, index) => {
      const tilt = (index % 2 ? 1 : -1) * (9 + index % 3 * 5);
      const turn = "rotateY(24deg)";
      return book.animate([
        { transform: `translateY(-120vh) rotate(${tilt * 2}deg) ${turn}`, easing: "cubic-bezier(.5,0,.9,.6)" },
        { transform: `translateY(0) rotate(${tilt * .35}deg) ${turn}`, offset: .5, easing: "ease-out" },
        { transform: `translateY(-52px) rotate(${-tilt * .3}deg) ${turn}`, offset: .68, easing: "ease-in" },
        { transform: `translateY(0) rotate(${tilt * .12}deg) ${turn}`, offset: .84, easing: "ease-out" },
        { transform: `translateY(-9px) ${turn}`, offset: .92, easing: "ease-in" }, { transform: turn },
      ], { duration: 1250, delay: 120 + index * 130, fill: "backwards" });
    });
    const move = (event: PointerEvent) => hero.querySelector<HTMLElement>("#shelf")?.style.setProperty("--mx", (event.clientX / window.innerWidth * 2 - 1).toFixed(2));
    hero.addEventListener("pointermove", move);
    const disable = () => {
      cancelled = true;
      entrances.forEach(animation => animation.cancel());
      controller.current?.dispose(); controller.current = null;
      setActive(false);
    };
    motion.addEventListener("change", disable);
    const lost = () => { if (!cancelled) disable(); };
    section.querySelector("canvas")?.addEventListener("webglcontextlost", lost);
    void (async () => {
      try {
        const flightPath = "/animations/winners-flight.js";
        const wallPath = "/animations/winners-wall.js";
        const [renderer, wall] = await Promise.all([import(/* @vite-ignore */ flightPath), import(/* @vite-ignore */ wallPath)]);
        if (cancelled) return;
        const scene = await renderer.flight(section, wall.default, atlas.url);
        if (cancelled) { scene.dispose(); return; }
        controller.current = scene;
        // Do not jump back to the top if someone starts browsing before loading finishes.
        if (window.scrollY < 40) setActive(true);
        else {
          const backToTop = () => { if (!cancelled && window.scrollY < 40) { setActive(true); window.removeEventListener("scroll", backToTop); } };
          window.addEventListener("scroll", backToTop, { passive: true });
          removeScroll = () => window.removeEventListener("scroll", backToTop);
        }
      } catch { /* Texture or WebGL unavailable: keep the working shelf. */ }
    })();
    return () => {
      cancelled = true; removeScroll();
      entrances.forEach(animation => animation.cancel());
      hero.removeEventListener("pointermove", move);
      motion.removeEventListener("change", disable);
      section.querySelector("canvas")?.removeEventListener("webglcontextlost", lost);
      controller.current?.dispose(); controller.current = null;
    };
  }, []);
  useEffect(() => { if (active) controller.current?.start(); }, [active]);
  return (
    <>
    <style>{flightCSS}</style>
    <section ref={heroRef} data-flight-active={active} className="hero bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--y) overflow-clip relative">
      <div className="in mx-auto max-w-[1320px] text-center">
        <ImportedHeroHeading flying={false} />
        <div className="items-end gap-[clamp(12px,1.9vw,26px)] justify-center [perspective:1500px]" id="shelf">
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'MK Junior Literacy Pupil’s Book 1 by Kakembo Lucy, UGX 18,500. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'MK Junior Literacy Pupil’s Book 1 by Kakembo Lucy, UGX 18,500. Open'} onClick={() => setOpenBook(open => open === 'MK Junior Literacy Pupil’s Book 1 by Kakembo Lucy, UGX 18,500. Open' ? null : 'MK Junior Literacy Pupil’s Book 1 by Kakembo Lucy, UGX 18,500. Open')} aria-label="MK Junior Literacy Pupil’s Book 1 by Kakembo Lucy, UGX 18,500. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">MK Junior Literacy Pupil’s Book 1<b className="text-[15px] mt-auto">UGX 18,500</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/d246214720b11914.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'MK Primary English Pupil’s Book 5, UGX 24,500. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'MK Primary English Pupil’s Book 5, UGX 24,500. Open'} onClick={() => setOpenBook(open => open === 'MK Primary English Pupil’s Book 5, UGX 24,500. Open' ? null : 'MK Primary English Pupil’s Book 5, UGX 24,500. Open')} aria-label="MK Primary English Pupil’s Book 5, UGX 24,500. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">MK Primary English Pupil’s Book 5<b className="text-[15px] mt-auto">UGX 24,500</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/a02068bb7d7bb7d9.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'Cambridge Advanced Learner’s Dictionary, UGX 65,000. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'Cambridge Advanced Learner’s Dictionary, UGX 65,000. Open'} onClick={() => setOpenBook(open => open === 'Cambridge Advanced Learner’s Dictionary, UGX 65,000. Open' ? null : 'Cambridge Advanced Learner’s Dictionary, UGX 65,000. Open')} aria-label="Cambridge Advanced Learner’s Dictionary, UGX 65,000. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">Cambridge Advanced Learner’s Dictionary<b className="text-[15px] mt-auto">UGX 65,000</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/80aafe8009c9f83f.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'Kobta junior workbook english - P2, UGX 16,000. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'Kobta junior workbook english - P2, UGX 16,000. Open'} onClick={() => setOpenBook(open => open === 'Kobta junior workbook english - P2, UGX 16,000. Open' ? null : 'Kobta junior workbook english - P2, UGX 16,000. Open')} aria-label="Kobta junior workbook english - P2, UGX 16,000. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">Kobta junior workbook english - P2<b className="text-[15px] mt-auto">UGX 16,000</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/abb9fa0ff082d47c.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'Longman Active Study Dictionary, UGX 55,000. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'Longman Active Study Dictionary, UGX 55,000. Open'} onClick={() => setOpenBook(open => open === 'Longman Active Study Dictionary, UGX 55,000. Open' ? null : 'Longman Active Study Dictionary, UGX 55,000. Open')} aria-label="Longman Active Study Dictionary, UGX 55,000. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">Longman Active Study Dictionary<b className="text-[15px] mt-auto">UGX 55,000</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/0d9b0dbc6c7b0f4d.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'MK Integrated Primary Science Pupil’s Book 4 by MK Primary Science Panel, UGX 27,000. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'MK Integrated Primary Science Pupil’s Book 4 by MK Primary Science Panel, UGX 27,000. Open'} onClick={() => setOpenBook(open => open === 'MK Integrated Primary Science Pupil’s Book 4 by MK Primary Science Panel, UGX 27,000. Open' ? null : 'MK Integrated Primary Science Pupil’s Book 4 by MK Primary Science Panel, UGX 27,000. Open')} aria-label="MK Integrated Primary Science Pupil’s Book 4 by MK Primary Science Panel, UGX 27,000. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">MK Integrated Primary Science Pupil’s Book 4<b className="text-[15px] mt-auto">UGX 27,000</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/f54a2006990c868c.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'Longhorn Integrated Science Pupil’s Book 6, UGX 25,000. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'Longhorn Integrated Science Pupil’s Book 6, UGX 25,000. Open'} onClick={() => setOpenBook(open => open === 'Longhorn Integrated Science Pupil’s Book 6, UGX 25,000. Open' ? null : 'Longhorn Integrated Science Pupil’s Book 6, UGX 25,000. Open')} aria-label="Longhorn Integrated Science Pupil’s Book 6, UGX 25,000. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">Longhorn Integrated Science Pupil’s Book 6<b className="text-[15px] mt-auto">UGX 25,000</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/93648d45a78c21fa.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'MK Primary Mathematics Pupil’s Book 6 (Competence Based), UGX 27,000. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'MK Primary Mathematics Pupil’s Book 6 (Competence Based), UGX 27,000. Open'} onClick={() => setOpenBook(open => open === 'MK Primary Mathematics Pupil’s Book 6 (Competence Based), UGX 27,000. Open' ? null : 'MK Primary Mathematics Pupil’s Book 6 (Competence Based), UGX 27,000. Open')} aria-label="MK Primary Mathematics Pupil’s Book 6 (Competence Based), UGX 27,000. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">MK Primary Mathematics Pupil’s Book 6 (Competence Based)<b className="text-[15px] mt-auto">UGX 27,000</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/9560e6cdddff8e02.avif\")" }} />
          </button>
        </div>
      </div>
      <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) [box-shadow:rgb(122,114,240)_0px_-6px_inset] h-[26px] relative z-1" />
    </section>
    <section ref={flightRef} id="fl3" className={active ? "fl3 go3" : "fl3"} aria-label="The shop in one book">
      <div className="fp">
        <div className="fc fc1" id="fc1"><div className="in mx-auto max-w-[1320px] text-center"><ImportedHeroHeading flying /></div></div>
        <canvas aria-hidden="true" />
        <div className="fc fc2"><h2>and the whole shop flies out</h2></div>
        <div className="fc fc3"><div className="fcb"><h2>Tap any cover to buy it</h2><div><Link className="btn" to="/shop">See all books</Link></div></div></div>
        <span className="ft" hidden />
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
        <Link to="/shop/secondary" search={{ page: 1 }}><i className="mr-[8px] [vertical-align:-1px]" style={{ "--c": "#E3173E" } as CSSProperties} />Secondary, O level</Link>
        <Link to="/shop/alevel" search={{ page: 1 }}><i className="mr-[8px] [vertical-align:-1px]" style={{ "--c": "#0B1F4B" } as CSSProperties} />A level</Link>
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
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Secondary, O level</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">S1 to S4 and UCE. {catalogueManifest.collections["department/secondary"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#0B1F4B", "--t": "#fff" } as CSSProperties} to="/shop/alevel" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">A level</b>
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

function ImportedSectionFromNewTaxiPark() {
  return (
    <section className="mp sec bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n)">
      <div className="in items-center gap-[clamp(20px,5vw,70px)] mx-auto max-w-[1320px]">
        <div>
          <h2>From New Taxi Park to your door</h2>
          <p style={{ fontSize: "18px", maxWidth: "42ch" }}>UGX 5,000 delivery, and free once your bag reaches UGX 250,000. Checkout covers Uganda, Kenya, Tanzania, Rwanda and Burundi.</p>
          <p style={{ maxWidth: "42ch" }}>Further away? Send your list and we will quote shipping before you pay.</p>
          <a className="btn w" href="https://wa.me/256701575379?text=Hello%20Fresh%20Teacher%E2%80%99s%20Bookshop%2C%20please%20quote%20shipping%20to%3A%20">Ask for a shipping quote</a>
        </div>
        <svg className="h-auto overflow-visible w-full" viewBox="0 0 660 480" role="img" aria-label="Routes from Kampala to Nairobi, Dar es Salaam, Kigali and Bujumbura">
          <g>
            <path className="rt fill-none" d="M253.30370370370363,97.52380952380953 Q367.847619047619 43.7316402116402 448.02962962962965,166.24761904761905" />
            <circle r="8" fill="#FFB8D2">
              <animateMotion {...({ dur: "3.4s", repeatCount: "indefinite", path: "M253.30370370370363,97.52380952380953 Q367.847619047619 43.7316402116402 448.02962962962965,166.24761904761905" } as any)} />
            </circle>
            <circle cx="448.02962962962965" cy="166.24761904761905" r="9" fill="#fff" />
            <text className="fill-white" x="462.02962962962965" y="172.24761904761905">Nairobi</text>
          </g>
          <g>
            <path className="rt fill-none" d="M253.30370370370363,97.52380952380953 Q482.0603174603175 119.63703703703695 561.0074074074075,397.1428571428571" />
            <circle r="8" fill="#FFB8D2">
              <animateMotion {...({ dur: "4s", repeatCount: "indefinite", path: "M253.30370370370363,97.52380952380953 Q482.0603174603175 119.63703703703695 561.0074074074075,397.1428571428571" } as any)} />
            </circle>
            <circle cx="561.0074074074075" cy="397.1428571428571" r="9" fill="#fff" />
            <text className="fill-white" x="451.0074074074075" y="433.1428571428571">Dar es Salaam</text>
          </g>
          <g>
            <path className="rt fill-none" d="M253.30370370370363,97.52380952380953 Q219.5322751322751 85.20761904761906 137.5703703703703,193.90476190476193" />
            <circle r="8" fill="#FFB8D2">
              <animateMotion {...({ dur: "4.6s", repeatCount: "indefinite", path: "M253.30370370370363,97.52380952380953 Q219.5322751322751 85.20761904761906 137.5703703703703,193.90476190476193" } as any)} />
            </circle>
            <circle cx="137.5703703703703" cy="193.90476190476193" r="9" fill="#fff" />
            <text className="fill-white" x="61.57037037037031" y="199.90476190476193">Kigali</text>
          </g>
          <g>
            <path className="rt fill-none" d="M253.30370370370363,97.52380952380953 Q218.4391534391534 103.917671957672 105.4222222222222,253.82857142857145" />
            <circle r="8" fill="#FFB8D2">
              <animateMotion {...({ dur: "5.199999999999999s", repeatCount: "indefinite", path: "M253.30370370370363,97.52380952380953 Q218.4391534391534 103.917671957672 105.4222222222222,253.82857142857145" } as any)} />
            </circle>
            <circle cx="105.4222222222222" cy="253.82857142857145" r="9" fill="#fff" />
            <text className="fill-white" x="57.4222222222222" y="287.8285714285714">Bujumbura</text>
          </g>
          <circle cx="253.30370370370363" cy="97.52380952380953" r="17" fill="#E3173E" stroke="#fff" strokeWidth="5" />
          <text className="fill-white" style={{ fontSize: "28px" }} x="209.30370370370363" y="67.52380952380953">Kampala</text>
        </svg>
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
      <div className="in ft gap-y-[36px] gap-x-[clamp(24px,4vw,64px)] mx-auto max-w-[1320px]">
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
      <div className="in end text-[14px] mx-auto max-w-[1320px]">Fresh Teacher’s Bookshop, Kampala. You pay in Uganda shillings; other currencies are a guide. <a href="https://www.exchangerate-api.com">Rates by Exchange Rate API</a></div>
    </footer>
  );
}
