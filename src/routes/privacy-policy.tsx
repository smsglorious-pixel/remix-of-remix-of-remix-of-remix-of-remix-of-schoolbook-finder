import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/privacy-policy.css?raw";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: [{ title: "Privacy Policy | Fresh Teacher’s Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:title", content: "Privacy Policy | Fresh Teacher’s Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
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
        <ImportedSectionPrivacyPolicy />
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

function ImportedSectionPrivacyPolicy() {
  return (
    <section className="in doc mx-auto max-w-[760px]" style={{ paddingBlock: "clamp(28px, 5vw, 64px) clamp(48px, 7vw, 96px)" } as CSSProperties}>
      <h1 className="text-[clamp(34px,5.4vw,60px)]">Privacy Policy</h1>
      <p>Fresh Teacher’s Bookshop, located in Kampala, Uganda, is committed to protecting the privacy and security of your personal information. This Privacy Policy outlines how we collect, use, store, disclose, and protect your information when you use our website, make purchases, or interact with our services. By accessing our website or providing your personal information, you consent to the practices described in this policy. Fresh Teacher’s Bookshop reserves the right to update or modify this Privacy Policy at any time, with changes effective upon posting to our website. Your continued use of our services after such changes constitutes acceptance of the revised policy.</p>
      <h2>Information We Collect</h2>
      <p>We collect information to provide and improve our services, process orders, and communicate with you. The types of information we may collect include:</p>
      <li className="my-[8px] mx-0">Contact Information: Name, email address, phone number, and shipping/billing address provided during account creation, order placement, or customer service interactions.</li>
      <li className="my-[8px] mx-0">Payment Information: Credit/debit card details, mobile money details, or other payment information processed through secure payment gateways. We do not store full payment details on our servers.</li>
      <li className="my-[8px] mx-0">Account Information: Username, password, and order history associated with your Fresh Teacher’s Bookshop account.</li>
      <li className="my-[8px] mx-0">Browsing Data: IP address, browser type, operating system, referring URLs, and pages visited on our website, collected through cookies, web beacons, or similar technologies.</li>
      <li className="my-[8px] mx-0">Usage Data: Information about how you interact with our website, such as search queries, time spent on pages, and items added to your cart.</li>
      <li className="my-[8px] mx-0">Aggregated Data: Statistical or anonymized data derived from user interactions, used for analytics and improving our services.</li>
      <h2>How We Collect Information</h2>
      <p>We collect information through the following methods:</p>
      <li className="my-[8px] mx-0">Directly from You: When you create an account, place an order, contact customer service, or subscribe to our newsletter.</li>
      <li className="my-[8px] mx-0">Automatically: Through cookies, server logs, and other tracking technologies when you visit our website. You may manage cookie preferences through your browser settings.</li>
      <li className="my-[8px] mx-0">Third Parties: From payment processors, shipping partners, or analytics providers, subject to their respective privacy policies.</li>
      <h2>How We Use Your Information</h2>
      <p>Fresh Teacher’s Bookshop uses your information for the following purposes:</p>
      <li className="my-[8px] mx-0">Order Processing: To process and fulfill your orders, including payment processing, shipping, and order confirmation.</li>
      <li className="my-[8px] mx-0">Customer Service: To respond to inquiries, provide support, and resolve issues via email (winnersbookshop@gmail.com) or phone (+256772575379).</li>
      <li className="my-[8px] mx-0">Account Management: To manage your account, maintain order history, and provide personalized recommendations.</li>
      <li className="my-[8px] mx-0">Marketing and Communications: To send promotional emails, newsletters, or updates about our products and services, with your consent where required by law. You may opt out of marketing communications at any time by following the unsubscribe instructions in our emails.</li>
      <li className="my-[8px] mx-0">Website Improvement: To analyze website usage, enhance functionality, and optimize user experience through aggregated and anonymized data.</li>
      <li className="my-[8px] mx-0">Legal Compliance: To comply with applicable laws, regulations, or legal processes, such as responding to court orders or tax requirements.</li>
      <h2>How We Share Your Information</h2>
      <p>Fresh Teacher’s Bookshop does not sell, rent, or trade your personal information to third parties for marketing purposes. We may share your information in the following circumstances:</p>
      <li className="my-[8px] mx-0">Service Providers: With trusted third-party providers who assist with payment processing, shipping, website hosting, analytics, or customer service. These providers are contractually obligated to protect your information and use it only for the services they provide.</li>
      <li className="my-[8px] mx-0">Legal Requirements: When required by law, such as to comply with a subpoena, court order, or other legal process, or to protect the rights, property, or safety of Fresh Teacher’s Bookshop, our customers, or the public.</li>
      <li className="my-[8px] mx-0">Business Transfers: In the event of a merger, acquisition, or sale of all or part of our business, your information may be transferred as part of the transaction, subject to confidentiality agreements.</li>
      <h2>Data Security</h2>
      <p>We implement reasonable technical, administrative, and physical safeguards to protect your personal information from unauthorized access, loss, misuse, or alteration. These measures include:</p>
      <li className="my-[8px] mx-0">Secure Sockets Layer (SSL) encryption for data transmission.</li>
      <li className="my-[8px] mx-0">Secure storage of sensitive information in encrypted formats.</li>
      <li className="my-[8px] mx-0">Restricted access to personal information, limited to authorized personnel only.</li>
      <p>Despite these measures, no online system is completely secure. Fresh Teacher’s Bookshop shall not be liable for any losses, damages, or costs arising from unauthorized access to or breaches of your information, except where such incidents result from our gross negligence or wilful misconduct.</p>
      <h2>Data Retention</h2>
      <p>We retain your personal information only for as long as necessary to fulfil the purposes outlined in this Privacy Policy, including:</p>
      <li className="my-[8px] mx-0">Order Data: Retained for a period of 7 years to comply with tax and accounting regulations in Uganda.</li>
      <li className="my-[8px] mx-0">Account Information: Retained until you request deletion of your account, unless required for legal or operational purposes.</li>
      <li className="my-[8px] mx-0">Browsing Data: Retained for up to 12 months for analytics purposes, unless anonymized.</li>
      <p>Upon expiration of the retention period or upon your request, we will delete or anonymize your information, subject to applicable legal requirements.</p>
      <h2>Your Rights and Choices</h2>
      <p>As a user of our services, you have the following rights, subject to applicable laws:</p>
      <li className="my-[8px] mx-0">Access: Request a copy of the personal information we hold about you.</li>
      <li className="my-[8px] mx-0">Correction: Request correction of inaccurate or incomplete information.</li>
      <li className="my-[8px] mx-0">Deletion: Request deletion of your personal information, subject to legal retention obligations.</li>
      <li className="my-[8px] mx-0">Opt-Out: Unsubscribe from marketing communications by clicking the unsubscribe link in our emails or contacting us directly.</li>
      <li className="my-[8px] mx-0">Cookies: Manage cookie preferences through your browser settings or by opting out of non-essential cookies on our website.</li>
      <p>To exercise any of these rights, please contact us at winnersbookshop@gmail.com or +256772575379. We will respond to your request within 30 days, subject to verification of your identity.</p>
      <h2>International Data Transfers</h2>
      <p>For international orders, your personal information may be transferred to and processed in countries outside Uganda, such as for payment processing or shipping. These transfers are conducted in compliance with applicable data protection laws, using safeguards such as contractual agreements with third-party providers to ensure your information is protected. By placing an international order, you consent to such transfers.</p>
      <h2>Cookies</h2>
      <p>Our website uses cookies and similar technologies to enhance functionality, analyse usage, and deliver personalized content. Cookies may include:</p>
      <li className="my-[8px] mx-0">Essential Cookies: Necessary for website operation, such as maintaining your session or cart contents.</li>
      <li className="my-[8px] mx-0">Analytics Cookies: Used to collect anonymized data on website usage.</li>
      <li className="my-[8px] mx-0">Marketing Cookies: Used to deliver targeted advertisements, with your consent.</li>
      <p>You may disable cookies through your browser settings, but this may limit certain website functionalities. For more information, please review our Cookie Policy on our website.</p>
      <h2>Third-Party Links</h2>
      <p>Our website may contain links to third-party websites, such as payment gateways or social media platforms. Fresh Teacher’s Bookshop is not responsible for the privacy practices or content of these websites. We encourage you to review the privacy policies of any third-party sites you visit.</p>
      <h2>Governing Law</h2>
      <p>This Privacy Policy is governed by the laws of Uganda. Any disputes arising from this policy or our handling of your personal information shall be subject to the exclusive jurisdiction of the courts in Kampala, Uganda.</p>
      <h2>Contact Information</h2>
      <p>For any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our customer service team:</p>
      <li className="my-[8px] mx-0">Email: winnersbookshop@gmail.com</li>
      <li className="my-[8px] mx-0">Phone: +256772575379</li>
      <li className="my-[8px] mx-0">Hours: Monday through Friday, 9:00 AM to 5:00 PM East Africa Time (EAT)</li>
      <li className="my-[8px] mx-0">Address: Fresh Teacher’s Bookshop, Kampala, Uganda</li>
      <h2>Entire Agreement</h2>
      <p>This Privacy Policy, together with our Terms and Conditions, Shipping Policy, and Return and Exchange Policy, constitutes the entire agreement between you and Fresh Teacher’s Bookshop regarding the collection, use, and protection of your personal information. This policy supersedes any prior agreements or understandings, whether written or oral, relating to the subject matter herein.</p>
      <p>Fresh Teacher’s Bookshop reserves the right to update or modify this Privacy Policy at any time. Changes will be effective upon posting to our website, and your continued use of our services constitutes acceptance of the updated policy.</p>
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
              <a href="#">Privacy</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="in end text-[14px] mx-auto max-w-[1320px]">Fresh Teacher’s Bookshop, Kampala. You pay in Uganda shillings; other currencies are a guide. <a href="https://www.exchangerate-api.com">Rates by Exchange Rate API</a></div>
    </footer>
  );
}
