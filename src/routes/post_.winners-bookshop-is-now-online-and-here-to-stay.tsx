import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/post.winners-bookshop-is-now-online-and-here-to-stay.css?raw";

export const Route = createFileRoute("/post_/winners-bookshop-is-now-online-and-here-to-stay")({
  head: () => ({ meta: [{ title: "Fresh Teacher’s Bookshop is now online and here to stay | Fresh Teacher’s Bookshop" }, { name: "description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:title", content: "Fresh Teacher’s Bookshop is now online and here to stay | Fresh Teacher’s Bookshop" }, { property: "og:description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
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
        <ImportedArticleWinnersBookshopIsNow />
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

function ImportedArticleWinnersBookshopIsNow() {
  return (
    <article className="in doc mx-auto max-w-[760px]" style={{ paddingBlock: "clamp(28px, 5vw, 64px) clamp(48px, 7vw, 96px)" } as CSSProperties}>
      <p>
        <a href="/blog">Blog</a>
      </p>
      <h1 className="text-[clamp(34px,5.4vw,60px)]">Fresh Teacher’s Bookshop is now online and here to stay</h1>
      <p style={{ margin: "14px 0px 30px" }}>12 June 2026</p>
      <p>Starting something new can be exciting and a bit challenging. Today, I want to share some great news that will make your academic life easier and more enjoyable. Fresh Teacher’s Bookshop has officially entered the online space, and we are here to stay. Our main focus is on class books, but we are ready to explore much more. Whether you are a student, a parent, or a school, we have something special for you. Let me take you through what this means and how it can help you.</p>
      <p>
        <img className="h-auto max-w-full" src="/site-assets/d97322890922cdc7.jpg" alt="Eye-level view of a laptop screen showing an online bookshop homepage" loading="lazy" />
      </p>
      <h2>Why going online matters for academic success</h2>
      <p>Books have always been the foundation of learning. But finding the right books at the right time can be a struggle. This is where Fresh Teacher’s Bookshop’s online platform comes in. By moving online, we make it easier for you to access the books you need without leaving your home or school.</p>
      <p>You can browse through a wide range of class books for all levels, from primary school to university. This means you can find textbooks, workbooks, and reference materials all in one place. No more running around town or waiting in long queues.</p>
      <p>Besides books, we also offer a variety of stationery items. These are essentials that every student and teacher needs. From pens and notebooks to art supplies and calculators, we have it all. Our goal is to be your one-stop shop for everything academic.</p>
      <p>This online presence also means faster delivery and better customer service. You can place your order anytime and get it delivered right to your doorstep. This saves time and effort, allowing you to focus more on your studies.</p>
      <h2>How we support schools, parents, and learners</h2>
      <p>We understand that schools, parents, and learners have different needs. That is why we have designed our online shop to cater to all of you.</p>
      <p>For schools, we offer bulk orders and special packages. This helps schools get all the books and stationery they need for their students at once. It also makes budgeting easier and ensures that every student has the right materials.</p>
      <p>Parents can shop with confidence knowing that the books are the correct editions and meet the curriculum requirements. We provide clear descriptions and guidance to help you choose the right books for your child’s grade.</p>
      <p>Learners benefit from having access to a wide selection of books and supplies. Whether you need a specific textbook or just want to explore additional reading materials, you will find them here. We also offer study guides and exam preparation books to help you succeed.</p>
      <p>One example of what we offer is the <b>Primary School Mathematics Textbook</b>. This book is designed to make math easy and fun for young learners. It covers all the topics needed for primary school and includes exercises to practice.</p>
      <p>Another useful product is the <b>Executive Notebook</b>. This notebook is perfect for taking notes in class or doing homework. It has quality paper and a sturdy cover, making it durable for daily use.</p>
      <p>For stationery, the <b>Gel Ink Pen Set</b> is a favorite. These pens write smoothly and come in different colors. They are great for highlighting important points or making notes more colorful.</p>
      <p>You can learn more about these products here:  </p>
      <ul>
        <li className="my-[8px] mx-0">
          <p>Primary School Mathematics Textbook  </p>
        </li>
        <li className="my-[8px] mx-0">
          <p>Executive Notebook  </p>
        </li>
        <li className="my-[8px] mx-0">
          <p>Gel Ink Pen Set</p>
        </li>
      </ul>
      <h2>What makes Fresh Teacher’s Bookshop different online</h2>
      <p>You might wonder what sets us apart from other online bookshops. The answer is simple: we focus on academic needs with care and expertise.</p>
      <p>Our team knows the local curriculum well. We make sure that the books we offer match what schools in Kampala use. This means you get the right materials without confusion.</p>
      <p>We also pay attention to quality. All our books and stationery come from trusted suppliers. This ensures that you get durable and reliable products.</p>
      <p>Our website is easy to use. You can search by subject, grade, or type of product. The checkout process is simple and secure. Plus, our customer support is ready to help if you have any questions.</p>
      <p>We believe that education is a journey. By providing the right tools, we want to support you every step of the way. Our online shop is not just a store; it is a partner in your academic success.</p>
      <p>
        <img className="h-auto max-w-full" src="/site-assets/18b5f6b781d0adf3.jpg" alt="Close-up view of a stack of textbooks and stationery on a wooden table" loading="lazy" />
      </p>
      <h2>How to get started with our online shop</h2>
      <p>Getting started is easy. Just visit our website and explore the categories. You can find books for all school levels and a wide range of stationery.</p>
      <p>If you are a parent or learner, you can search for the exact book you need by entering the title or subject. For schools, there is an option to request bulk orders or special packages.</p>
      <p>Once you find what you want, add the items to your cart and proceed to checkout. You can pay using secure online methods. After that, your order will be prepared and delivered to your address.</p>
      <p>We also offer advice and recommendations if you are unsure about what to buy. Our team is happy to guide you to the best choices for your academic needs.</p>
      <h2>Looking ahead: more than just books</h2>
      <p>While class books are our main focus, we are excited to explore other areas. We want to bring you more academic resources, including digital materials, exam past papers, and learning aids.</p>
      <p>We also plan to expand our stationery range to include more specialized items for art, science, and technology subjects.</p>
      <p>Our goal is to grow with you and meet your changing needs. By staying online, we can update our offerings quickly and keep you informed about new products and deals.</p>
      <p>We invite you to join us on this journey. Explore our online shop, try out our products, and share your feedback. Together, we can build a strong academic community in Kampala.</p>
      <p>
        <img className="h-auto max-w-full" src="/site-assets/4f248b96233bc11a.jpg" alt="High angle view of a delivery box filled with books and stationery ready to be shipped" loading="lazy" />
      </p>
      <p>Fresh Teacher’s Bookshop is more than a store. It is a place where students, parents, and schools find the tools they need to succeed. Our online presence means convenience, quality, and support are just a click away. We are here to help you achieve your academic goals with ease and confidence. Visit us today and see how we can make a difference in your learning journey.</p>
    </article>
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
