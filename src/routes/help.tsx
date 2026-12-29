import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/help.css?raw";

export const Route = createFileRoute("/help")({
  head: () => ({ meta: [{ title: "Help and delivery | Fresh Teacher’s Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:title", content: "Help and delivery | Fresh Teacher’s Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {

  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}"}</style>
      <a className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" href="#main">Skip to the shop</a>
      <main id="main">
        <ImportedSectionWeAreWithYou />
      </main>
      <div className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" id="say" role="status" aria-live="polite" />
    </>
  );
}

function ImportedSectionWeAreWithYou() {
  return (
    <section className="in mx-auto max-w-[1320px]" style={{ paddingBlock: "clamp(28px, 5vw, 64px) clamp(48px, 7vw, 96px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "clamp(28px, 5vw, 80px)" } as CSSProperties}>
      <div>
        <h1 className="text-[clamp(34px,5.4vw,60px)]">We are with you all the way.</h1>
        <p style={{ fontSize: "19px", maxWidth: "38ch" }}>Stuck on a title, a class or a payment? A person at the shop answers.</p>
        <p>
          <a className="btn wa" href="https://wa.me/256750687790">WhatsApp 0750 687 790</a>
        </p>
        <p>
          <a className="btn l" href="tel:+256786812837">Call 0786 812 837</a>
        </p>
        <p>Golden Years House,<br />Shop 692, Ground Floor,<br />Kanyanya, Kitara</p>
        <p>
          <Link to="/shipping-returns">Full shipping and returns policy</Link>
        </p>
      </div>
      <div>
        <details>
          <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">How do I order?</summary>
          <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Search or pick a class, tap Add, open your bag and choose Checkout. You can also send the same bag to us on WhatsApp with one tap.</p>
        </details>
        <details>
          <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">What if I cannot find an item?</summary>
          <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Send the name on WhatsApp 0750 687 790. We check, tell you the price, and arrange delivery or pickup once you agree.</p>
        </details>
        <details>
          <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">Why do some books show a drawn jacket?</summary>
          <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">We are still photographing the shelves. The title, publisher and price are the real ones. Ask on WhatsApp and we will send you a photo.</p>
        </details>
        <details>
          <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">Do you have revision guides and past papers?</summary>
          <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Yes, for PLE, UCE and UACE. Tell us the level, subject and the years you need.</p>
        </details>
        <details>
          <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">Do you supply schools and offices?</summary>
          <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Yes. Send your list for a quotation.</p>
        </details>
      </div>
    </section>
  );
}

