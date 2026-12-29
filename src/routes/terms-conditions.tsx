import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/terms-conditions.css?raw";

export const Route = createFileRoute("/terms-conditions")({
  head: () => ({ meta: [{ title: "Terms and Conditions | Fresh Teacher’s Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:title", content: "Terms and Conditions | Fresh Teacher’s Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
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
        <ImportedSectionTermsAndConditions />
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

function ImportedSectionTermsAndConditions() {
  return (
    <section className="in doc mx-auto max-w-[760px]" style={{ paddingBlock: "clamp(28px, 5vw, 64px) clamp(48px, 7vw, 96px)" } as CSSProperties}>
      <h1 className="text-[clamp(34px,5.4vw,60px)]">Terms and Conditions</h1>
      <h2>Introduction</h2>
      <p>These Terms and Conditions ("Terms") govern your access to and use of the Fresh Teacher’s Bookshop online platform, operated from Kampala, Uganda, including all purchases, transactions, and interactions conducted through our website. By accessing our website, creating an account, or placing an order, you agree to be bound by these Terms in their entirety. If you do not agree with any provision of these Terms, you must refrain from using our website or services. Fresh Teacher’s Bookshop reserves the right to amend or update these Terms at its sole discretion, with changes becoming effective immediately upon posting to our website. Continued use of our services following such changes constitutes your acceptance of the revised Terms.</p>
      <h2>Use of the Website</h2>
      <p>To use our website or make purchases, you must be in need of our services or have the explicit consent of a legal guardian. By using our services, you represent and warrant that you meet these eligibility requirements. You are solely responsible for maintaining the confidentiality of your account credentials, including your username and password, and for all activities conducted under your account. You agree to notify Fresh Teacher’s Bookshop immediately of any unauthorized use of your account or any other security breach. Fresh Teacher’s Bookshop shall not be liable for any losses or damages arising from your failure to safeguard your account information. You agree not to engage in any of the following activities:</p>
      <li className="my-[8px] mx-0">Using the website for any unlawful or fraudulent purpose.</li>
      <li className="my-[8px] mx-0">Infringing upon the intellectual property rights of Fresh Teacher’s Bookshop or third parties.</li>
      <li className="my-[8px] mx-0">Attempting to interfere with the website’s functionality, including but not limited to introducing malware, viruses, or other harmful code.</li>
      <li className="my-[8px] mx-0">Engaging in any activity that disrupts or impairs the performance of our services or servers.</li>
      <li className="my-[8px] mx-0">Attempting to gain unauthorized access to our systems or customer data.</li>
      <p>Violation of these prohibitions may result in immediate termination of your access to the website and potential legal action.</p>
      <h2>Orders and Payments</h2>
      <p>All orders placed through our website are subject to acceptance by Fresh Teacher’s Bookshop. We reserve the right to refuse or cancel any order at our sole discretion, including but not limited to reasons such as product unavailability, pricing errors, suspected fraudulent activity, or non-compliance with these Terms. You will be notified via email if an order is cancelled, and any payments made will be refunded to the original payment method. All prices are displayed in Ugandan Shillings (UGX) for domestic transactions and in the applicable currency for international orders, as determined at checkout. Prices are subject to change without prior notice. Fresh Teacher’s Bookshop endeavours to ensure pricing accuracy; however, in the event of a pricing error, we reserve the right to cancel the order and issue a full refund. You are responsible for any applicable taxes, duties, or customs fees associated with your order, particularly for international shipments. Payments must be made through the secure payment methods provided at checkout. By submitting payment information, you represent and warrant that the information is accurate and that you are authorized to use the selected payment method. Fresh Teacher’s Bookshop reserves the right to decline any transaction if payment authorization fails or if fraud is suspected. All transactions are final upon order confirmation, subject to our Return and Exchange Policy.</p>
      <h2>Shipping and Delivery</h2>
      <p>Shipping and delivery of orders are governed by our Shipping Policy. By placing an order, you agree to comply with the terms outlined therein, including responsibility for providing accurate shipping information. Fresh Teacher’s Bookshop shall not be held liable for any delays, losses, or additional costs resulting from incorrect or incomplete shipping information, third-party carrier issues, or unforeseen circumstances such as natural disasters, political unrest, or other events beyond our reasonable control.</p>
      <h2>Returns and Exchanges</h2>
      <p>Returns and exchanges are subject to the terms outlined in our Return and Exchange Policy. You agree to adhere to the eligibility criteria, processes, and timelines specified therein. Fresh Teacher’s Bookshop reserves the right to refuse returns or exchanges that do not comply with the stated policy. Customers are responsible for return shipping costs unless the return is due to a defective product or an error attributable to Fresh Teacher’s Bookshop.</p>
      <h2>Intellectual Property</h2>
      <p>All content on the Fresh Teacher’s Bookshop website, including but not limited to text, images, logos, designs, product descriptions, and software, is the exclusive property of Fresh Teacher’s Bookshop or its licensors and is protected by copyright, trademark, and other intellectual property laws of Uganda and applicable international jurisdictions. You are granted a limited, non-exclusive, non-transferable license to access and use the website for personal, non-commercial purposes. You may not reproduce, distribute, modify, or create derivative works from any content on our website without prior written consent from Fresh Teacher’s Bookshop, except as permitted by law.</p>
      <h2>General Disclaimer</h2>
      <p>Fresh Teacher’s Bookshop strives to provide accurate and up-to-date information on our website, including product descriptions, pricing, and availability. However, we do not warrant that such information is free from errors, omissions, or inaccuracies. All content and services are provided on an "as is" and "as available" basis, without warranties of any kind, whether express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement. To the fullest extent permitted by law, Fresh Teacher’s Bookshop, its affiliates, officers, directors, employees, and agents shall not be liable for any losses, damages, or costs incurred by you or any third party arising from the use of our website, products, or services, whether direct, indirect, incidental, consequential, or punitive. This includes, but is not limited to, losses due to product defects, shipping delays, data breaches, or reliance on website content. By engaging with our services, you acknowledge and agree that any risks associated with transactions, including financial losses, are borne solely by you, and Fresh Teacher’s Bookshop is expressly indemnified against any claims or liabilities that may arise, except where such losses are directly caused by our gross negligence or wilful misconduct. In no event shall Fresh Teacher’s Bookshop’s total liability for any claim arising from or related to your use of our website or products exceed the amount paid by you for the specific order giving rise to the claim. This limitation applies to all claims, including but not limited to breach of contract, tort, negligence, or any other legal theory. Fresh Teacher’s Bookshop shall not be liable for any indirect, incidental, special, or consequential damages, including loss of profits, revenue, data, or goodwill, even if advised of the possibility of such damages. Your use of our website and services is governed by our Privacy Policy, which details how we collect, store, use, and protect your personal information. By using our website, you consent to the practices described in the Privacy Policy. Fresh Teacher’s Bookshop implements reasonable measures to safeguard your data but is not liable for unauthorized access or breaches caused by third parties or circumstances beyond our control.</p>
      <h2>Governing Law and Dispute Resolution</h2>
      <p>These Terms and any disputes arising from your use of our website or services shall be governed by and construed in accordance with the laws of Uganda, without regard to its conflict of law principles. In the event of a dispute, you agree to first contact Fresh Teacher’s Bookshop at winnersbookshop@gmail.com to attempt an amicable resolution. If a resolution cannot be reached within 30 days, any legal action shall be subject to the exclusive jurisdiction of the courts in Kampala, Uganda. You agree to waive any right to pursue disputes in any other jurisdiction or through class action proceedings.</p>
      <h2>Termination</h2>
      <p>Fresh Teacher’s Bookshop reserves the right to suspend or terminate your access to our website or services at any time, without notice, for any reason, including but not limited to violation of these Terms, suspected fraudulent activity, or conduct deemed harmful to our business or other users. Upon termination, your right to use our website ceases immediately, and any outstanding obligations, such as payment for orders, remain enforceable.</p>
      <h2>Force Majeure</h2>
      <p>Fresh Teacher’s Bookshop shall not be liable for any failure or delay in performing its obligations under these Terms due to events beyond its reasonable control, including but not limited to natural disasters, war, terrorism, government actions, labour strikes, or disruptions in supply chains, transportation, or internet services. In such cases, we will make reasonable efforts to notify you of delays and resume performance as soon as practicable.</p>
      <h2>Indemnification</h2>
      <p>You agree to indemnify, defend, and hold harmless Fresh Teacher’s Bookshop, its affiliates, officers, directors, employees, and agents from any claims, liabilities, damages, or expenses (including reasonable legal fees) arising from your use of our website, violation of these Terms, or infringement of any third-party rights, including intellectual property rights.</p>
      <h2>Severability</h2>
      <p>If any provision of these Terms is found to be invalid or unenforceable by a court of competent jurisdiction, such provision shall be severed, and the remaining provisions shall remain in full force and effect. The invalid provision shall be replaced with a valid one that most closely reflects the original intent.</p>
      <h2>Waiver</h2>
      <p>No failure or delay by Fresh Teacher’s Bookshop in exercising any right or remedy under these Terms shall constitute a waiver of that right or remedy. Any waiver must be in writing and signed by an authorized representative of Fresh Teacher’s Bookshop.</p>
      <h2>Contact Information</h2>
      <p>For any questions, concerns, or inquiries regarding these Terms and Conditions or our services, please contact our customer service team:</p>
      <li className="my-[8px] mx-0">Email: winnersbookshop@gmail.com</li>
      <li className="my-[8px] mx-0">Phone: +256772575379</li>
      <li className="my-[8px] mx-0">Hours: Monday through Friday, 9:00 AM to 5:00 PM East Africa Time (EAT)</li>
      <li className="my-[8px] mx-0">Address: Fresh Teacher’s Bookshop, Kampala, Uganda</li>
      <h2>Entire Agreement</h2>
      <p>These Terms, together with our Shipping Policy, Return and Exchange Policy, and Privacy Policy, constitute the entire agreement between you and Fresh Teacher’s Bookshop regarding the use of our website and services. These documents supersede any prior agreements, understandings, or representations, whether written or oral, relating to the subject matter herein. Fresh Teacher’s Bookshop reserves the right to update or modify these Terms and Conditions at any time. Changes will be effective upon posting to our website, and your continued use of our services constitutes acceptance of the updated Terms.</p>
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
              <a href="#">Terms</a>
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
