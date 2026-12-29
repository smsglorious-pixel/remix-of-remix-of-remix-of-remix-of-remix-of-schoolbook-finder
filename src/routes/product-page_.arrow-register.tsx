import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/product-page_/arrow-register")({
  beforeLoad: () => {
    throw redirect({ to: "/product-page/$bookId", params: { bookId: "winners-arrow-register" }, statusCode: 301 });
  },
  head: () => ({ meta: [{ title: "Arrow Register | Fresh Teacher’s Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:title", content: "Arrow Register | Fresh Teacher’s Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
});

