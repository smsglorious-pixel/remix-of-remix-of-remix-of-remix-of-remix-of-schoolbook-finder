import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/blog.css?raw";

export const Route = createFileRoute("/blog")({
  head: () => ({ meta: [{ title: "Blog | Fresh Teacher’s Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:title", content: "Blog | Fresh Teacher’s Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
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
        <div className="in top items-center gap-[clamp(10px,2vw,28px)] mx-auto max-w-[1320px]">
          <a aria-label="Fresh Teacher’s Bookshop, home" href="/">
            <img className="w-auto" src="/fresh-teacher-bookshop.svg" alt="Fresh Teacher’s Bookshop" width="140" height="44" />
          </a>
          <form className="sf flex-1 mx-auto max-w-[640px] relative" role="search" action="/shop" method="get">
            <input className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white h-[48px] w-full" id="q" name="q" type="search" placeholder="Search" aria-label="Search the shop" autoComplete="off" defaultValue="" />
            <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(11,31,75,0.5)_0px_24px_60px_-16px] max-h-[70vh] overflow-x-hidden overflow-y-auto z-5" id="sug" hidden />
          </form>
        </div>
        <nav className="dp" aria-label="Departments">
          <div className="in gap-[4px] mx-auto max-w-[1320px] overflow-x-auto [scrollbar-width:none]">
            <a className="flex-none font-medium" href="/shop/nursery">Nursery</a>
            <a className="flex-none font-medium" href="/shop/primary">Primary</a>
            <a className="flex-none font-medium" href="/shop/secondary">Secondary, O level</a>
            <a className="flex-none font-medium" href="/shop/alevel">A level</a>
            <a className="flex-none font-medium" href="/shop/university">University and law</a>
            <a className="flex-none font-medium" href="/shop/stories">Stories and novels</a>
            <a className="flex-none font-medium" href="/shop/reference">Dictionaries and atlases</a>
            <a className="flex-none font-medium" href="/shop/stationery">Stationery and more</a>
            <a className="flex-none font-medium" href="/shop/faith">Bibles and faith</a>
            <a className="flex-none font-medium" href="/shop/more">More finds</a>
          </div>
        </nav>
      </header>
      <main id="main">
        <ImportedSectionFromTheShop />
      </main>
      <ImportedFooterClosedForTheNight />
      <a className="btn wa bottom-[16px] [box-shadow:rgba(0,0,0,0.533)_0px_10px_24px_-8px] fixed right-[16px] z-25 [@media(width_<=_760px)]:h-[52px] [@media(width_<=_760px)]:w-[52px]" aria-label="Ask on WhatsApp" href="https://wa.me/256701575379?text=Hello%20Fresh%20Teacher%E2%80%99s%20Bookshop%2C%20please%20help%20me%20find%20a%20book." id="wa">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="M4 20l1.4-4.2A8.4 8.4 0 1 1 8.6 19zM8.5 10.5h7M8.5 13.8h4.5" />
        </svg>
        <span>Ask on WhatsApp</span>
      </a>
      <div className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" id="say" role="status" aria-live="polite" />
    </>
  );
}

function ImportedSectionFromTheShop() {
  return (
    <section className="in mx-auto max-w-[1320px]" style={{ paddingBlock: "clamp(28px, 5vw, 64px) clamp(48px, 7vw, 96px)" } as CSSProperties}>
      <h1 className="text-[clamp(34px,5.4vw,60px)]">From the shop</h1>
      <div style={{ marginTop: "30px" }}>
        <a style={{ display: "grid", gridTemplateColumns: "minmax(0px, 1fr) auto", gap: "20px", borderTop: "2px solid var(--n)", padding: "24px 0px", textDecoration: "none" } as CSSProperties} href="/post/top-bookshops-in-kampala-your-guide-to-local-literary-treasures">
          <span>
            <h2 style={{ fontSize: "clamp(21px, 2.6vw, 31px)" }}>Top Bookshops in Kampala: Your Guide to Local Literary Treasures</h2>
            <p style={{ margin: "8px 0px 0px", maxWidth: "70ch" }}>If you love books as much as I do, then exploring the vibrant bookshops in Kampala is a must. Whether you are a student hunting for textbooks, a parent looking for children’s stories, or an educator seeking teaching resources, Kampala’s local bookshops offer a rich variety of options. I’m excited to share some of the best spots where you can find everything from academic materials to inspiring reads. Let’s dive into the world of books right here in the heart of Uganda’s capital. Discovering...</p>
          </span>
          <span>9 August 2026</span>
        </a>
        <a style={{ display: "grid", gridTemplateColumns: "minmax(0px, 1fr) auto", gap: "20px", borderTop: "2px solid var(--n)", padding: "24px 0px", textDecoration: "none" } as CSSProperties} href="/post/discover-top-academic-bookshops-in-kampala">
          <span>
            <h2 style={{ fontSize: "clamp(21px, 2.6vw, 31px)" }}>Discover Top Academic Bookshops in Kampala</h2>
            <p style={{ margin: "8px 0px 0px", maxWidth: "70ch" }}>Finding the right academic resources can make a huge difference in your learning journey. Whether you are a student, a parent supporting your child, or an educator preparing lessons, having access to quality books and materials is essential. Kampala, the vibrant capital city, offers a variety of academic bookshops that cater to all educational levels. Today, I want to take you on a tour of some of the best places to find textbooks, reference materials, and study aids that will help you excel....</p>
          </span>
          <span>8 August 2026</span>
        </a>
        <a style={{ display: "grid", gridTemplateColumns: "minmax(0px, 1fr) auto", gap: "20px", borderTop: "2px solid var(--n)", padding: "24px 0px", textDecoration: "none" } as CSSProperties} href="/post/guide-to-buying-school-supplies-in-uganda">
          <span>
            <h2 style={{ fontSize: "clamp(21px, 2.6vw, 31px)" }}>Guide to Buying School Supplies in Uganda</h2>
            <p style={{ margin: "8px 0px 0px", maxWidth: "70ch" }}>Starting a new school term or year is always exciting. Whether you are preparing for primary school, secondary school, or university, having the right school supplies can make a big difference in your learning experience. I want to share with you a warm and practical guide to help you navigate the process of buying school supplies in Uganda. Together, we will explore what to look for, where to find quality materials, and how to make smart choices that fit your needs and budget. Understanding...</p>
          </span>
          <span>8 August 2026</span>
        </a>
        <a style={{ display: "grid", gridTemplateColumns: "minmax(0px, 1fr) auto", gap: "20px", borderTop: "2px solid var(--n)", padding: "24px 0px", textDecoration: "none" } as CSSProperties} href="/post/discovering-the-best-local-bookshops-in-kampala">
          <span>
            <h2 style={{ fontSize: "clamp(21px, 2.6vw, 31px)" }}>Discovering the Best Local Bookshops in Kampala</h2>
            <p style={{ margin: "8px 0px 0px", maxWidth: "70ch" }}>If you love books as much as I do, you know the joy of stepping into a cozy bookshop and finding just the right read. Kampala, with its vibrant culture and growing academic community, offers some wonderful local bookshops that cater to every reader’s needs. Whether you are a student hunting for textbooks, a parent looking for children’s stories, or an educator seeking teaching materials, these bookshops have something special for you. Let me take you on a tour of some of the best places to...</p>
          </span>
          <span>8 August 2026</span>
        </a>
        <a style={{ display: "grid", gridTemplateColumns: "minmax(0px, 1fr) auto", gap: "20px", borderTop: "2px solid var(--n)", padding: "24px 0px", textDecoration: "none" } as CSSProperties} href="/post/discover-the-role-of-academic-bookstores-in-kampala">
          <span>
            <h2 style={{ fontSize: "clamp(21px, 2.6vw, 31px)" }}>Discover the Role of Academic Bookstores in Kampala</h2>
            <p style={{ margin: "8px 0px 0px", maxWidth: "70ch" }}>When it comes to academic success, having the right resources at your fingertips makes all the difference. In Kampala, academic bookstores play a vital role in supporting learners at every level. From primary school students to university scholars, these bookstores are more than just shops - they are hubs of knowledge, inspiration, and community. Let’s explore how academic bookstores in Kampala contribute to education and why they deserve a special place in your learning journey. Why Academic...</p>
          </span>
          <span>8 August 2026</span>
        </a>
        <a style={{ display: "grid", gridTemplateColumns: "minmax(0px, 1fr) auto", gap: "20px", borderTop: "2px solid var(--n)", padding: "24px 0px", textDecoration: "none" } as CSSProperties} href="/post/top-tips-for-school-stationery-purchasing-tips-in-uganda">
          <span>
            <h2 style={{ fontSize: "clamp(21px, 2.6vw, 31px)" }}>Top Tips for School Stationery Purchasing Tips in Uganda</h2>
            <p style={{ margin: "8px 0px 0px", maxWidth: "70ch" }}>Getting ready for a new school term is always exciting. One of the most important tasks is gathering the right stationery. Having the right tools can make a big difference in how smoothly your studies go. Whether you are a student, a parent, or an educator, knowing how to choose the best school supplies is key. Let me share some practical tips to help you shop smart and get the most value when you buy school stationery in Uganda. Why Choosing the Right School Stationery Matters Starting the...</p>
          </span>
          <span>5 July 2026</span>
        </a>
        <a style={{ display: "grid", gridTemplateColumns: "minmax(0px, 1fr) auto", gap: "20px", borderTop: "2px solid var(--n)", padding: "24px 0px", textDecoration: "none" } as CSSProperties} href="/post/discover-the-top-bookshops-kampala-has-to-offer">
          <span>
            <h2 style={{ fontSize: "clamp(21px, 2.6vw, 31px)" }}>Discover the Top Bookshops Kampala Has to Offer</h2>
            <p style={{ margin: "8px 0px 0px", maxWidth: "70ch" }}>If you love books as much as I do, you know how important it is to find a great local bookshop. There is something special about browsing shelves filled with stories, knowledge, and inspiration. In Kampala, the vibrant heart of Uganda, bookshops are more than just stores - they are hubs of learning and community. Whether you are a student hunting for textbooks, a parent looking for children’s literature, or an educator seeking teaching resources, Kampala’s bookshops have something for...</p>
          </span>
          <span>3 July 2026</span>
        </a>
        <a style={{ display: "grid", gridTemplateColumns: "minmax(0px, 1fr) auto", gap: "20px", borderTop: "2px solid var(--n)", padding: "24px 0px", textDecoration: "none" } as CSSProperties} href="/post/why-academic-bookshops-in-kampala-stand-out">
          <span>
            <h2 style={{ fontSize: "clamp(21px, 2.6vw, 31px)" }}>Why Academic Bookshops in Kampala Stand Out</h2>
            <p style={{ margin: "8px 0px 0px", maxWidth: "70ch" }}>When it comes to finding the right academic resources, the experience can make all the difference. In Kampala, academic bookshops have carved out a special place for themselves by offering more than just books. They provide a welcoming environment where students, parents, and educators can find everything they need to support learning and growth. Let me take you through why these bookshops stand out and how they can be your best ally in academic success. The Unique Appeal of Academic...</p>
          </span>
          <span>3 July 2026</span>
        </a>
        <a style={{ display: "grid", gridTemplateColumns: "minmax(0px, 1fr) auto", gap: "20px", borderTop: "2px solid var(--n)", padding: "24px 0px", textDecoration: "none" } as CSSProperties} href="/post/find-quality-school-stationery-in-uganda-school-stationery-shopping-tips">
          <span>
            <h2 style={{ fontSize: "clamp(21px, 2.6vw, 31px)" }}>Find Quality School Stationery in Uganda: School Stationery Shopping Tips</h2>
            <p style={{ margin: "8px 0px 0px", maxWidth: "70ch" }}>Getting ready for a new school term is always exciting. One of the most important steps is gathering the right stationery. Having quality school supplies can make a big difference in how smoothly your studies go. Whether you are a student, a parent, or an educator, finding reliable and affordable stationery in Uganda is essential. I want to share some helpful tips and insights to make your school stationery shopping experience enjoyable and successful. Why Quality School Stationery Matters...</p>
          </span>
          <span>14 June 2026</span>
        </a>
        <a style={{ display: "grid", gridTemplateColumns: "minmax(0px, 1fr) auto", gap: "20px", borderTop: "2px solid var(--n)", padding: "24px 0px", textDecoration: "none" } as CSSProperties} href="/post/winners-bookshop-is-now-online-and-here-to-stay">
          <span>
            <h2 style={{ fontSize: "clamp(21px, 2.6vw, 31px)" }}>Fresh Teacher’s Bookshop is now online and here to stay</h2>
            <p style={{ margin: "8px 0px 0px", maxWidth: "70ch" }}>Starting something new can be exciting and a bit challenging. Today, I want to share some great news that will make your academic life easier and more enjoyable. Fresh Teacher’s Bookshop has officially entered the online space, and we are here to stay. Our main focus is on class books, but we are ready to explore much more. Whether you are a student, a parent, or a school, we have something special for you. Let me take you through what this means and how it can help you. Why going online matters for...</p>
          </span>
          <span>12 June 2026</span>
        </a>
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
              <a href="#">Blog</a>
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
