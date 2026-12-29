import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/about.css?raw";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Fresh Teacher’s Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:title", content: "About Fresh Teacher’s Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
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
        <section style={{ background: "var(--y)", paddingBlock: "clamp(40px, 7vw, 110px)" }}>
          <div className="in mx-auto max-w-[1320px]">
            <h1 style={{ maxWidth: "16ch", fontSize: "clamp(38px, 6.6vw, 80px)" }}>A whole school year, under one roof.</h1>
            <p style={{ fontSize: "clamp(18px, 1.8vw, 22px)", maxWidth: "52ch", margin: "22px 0px 0px" }}>Fresh Teacher’s Bookshop serves students, schools and companies from downtown Kampala, with textbooks at every level, novels, Bibles and office supplies.</p>
          </div>
        </section>
        <section className="in sec mx-auto max-w-[1320px]" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "34px" }}>
          <div>
            <b style={{ fontSize: "clamp(52px, 7vw, 92px)", fontWeight: "800", lineHeight: "1", letterSpacing: "-0.04em", color: "var(--v)" }}>9,458</b>
            <p style={{ fontSize: "19px", margin: "8px 0px 0px" }}>items on the shelves today</p>
          </div>
          <div>
            <b style={{ fontSize: "clamp(52px, 7vw, 92px)", fontWeight: "800", lineHeight: "1", letterSpacing: "-0.04em", color: "var(--v)" }}>326</b>
            <p style={{ fontSize: "19px", margin: "8px 0px 0px" }}>publishers and brands</p>
          </div>
          <div>
            <b style={{ fontSize: "clamp(52px, 7vw, 92px)", fontWeight: "800", lineHeight: "1", letterSpacing: "-0.04em", color: "var(--v)" }}>7</b>
            <p style={{ fontSize: "19px", margin: "8px 0px 0px" }}>days a week, open</p>
          </div>
        </section>
        <section className="in mx-auto max-w-[1320px]" style={{ paddingBottom: "clamp(48px, 7vw, 96px)" }}>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link className="btn" to="/shop" search={{ page: 1 }}>Browse the shelves</Link>
          </div>
        </section>
      </main>
      <div className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" id="say" role="status" aria-live="polite" />
    </>
  );
}

