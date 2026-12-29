import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/shipping-returns.css?raw";

export const Route = createFileRoute("/shipping-returns")({
  head: () => ({ meta: [{ title: "Shipping & Returns | Fresh Teacher’s Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:title", content: "Shipping & Returns | Fresh Teacher’s Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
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
        <ImportedSectionShippingReturns />
      </main>
      <div className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" id="say" role="status" aria-live="polite" />
    </>
  );
}

function ImportedSectionShippingReturns() {
  return (
    <section className="in doc mx-auto max-w-[760px]" style={{ paddingBlock: "clamp(28px, 5vw, 64px) clamp(48px, 7vw, 96px)" } as CSSProperties}>
      <h1 className="text-[clamp(34px,5.4vw,60px)]">Shipping &amp; Returns</h1>
      <div className="plain bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--y) mt-[20px] mr-0 mb-[34px] ml-0 p-[clamp(20px,4vw,32px)]">
        <h2>Returns in plain words</h2>
        <ul>
          <li className="my-[8px] mx-0">You have 14 days from delivery to tell us. Keep your receipt or order confirmation.</li>
          <li className="my-[8px] mx-0">Send it back unused, unmarked and in its original packaging.</li>
          <li className="my-[8px] mx-0">Changed your mind? You pay for the return trip, and the delivery fee is not refunded.</li>
          <li className="my-[8px] mx-0">Our mistake, or it arrived faulty? Send us a photo within 14 days. We pay the transport and replace or refund it.</li>
          <li className="my-[8px] mx-0">Special orders, personalised items, e-books and gift cards cannot be returned unless they are faulty.</li>
          <li className="my-[8px] mx-0">Use a delivery service that tracks the parcel. We are not responsible for a return lost on the way to us.</li>
          <li className="my-[8px] mx-0">Check your address and phone number at checkout. We are not responsible for delays from a wrong address or events outside our control.</li>
          <li className="my-[8px] mx-0">If something goes wrong, the most we owe is what you paid for the order.</li>
        </ul>
        <p>Nothing here takes away the rights the law gives you.</p>
      </div>
      <h2>Shipping Destinations</h2>
      <p>Fresh Teacher’s Bookshop, located in Kampala, Uganda, ships to addresses within Uganda and select international destinations. Please verify that your shipping address is correct at checkout, as we are not responsible for delays or losses due to incorrect or incomplete address information.</p>
      <h2>Shipping Methods and Costs</h2>
      <li className="my-[8px] mx-0">Standard Shipping: Available for all orders within Uganda. Estimated delivery time is 1-2 business days from the date of shipment. Cost: 5,000 UGX to 20,000 UGX, depending on the delivery location within Uganda.</li>
      <li className="my-[8px] mx-0">Expedited Shipping: Available for orders within Uganda. Estimated delivery time is 1 business day from the date of shipment. Cost: 20,000 UGX flat rate.</li>
      <li className="my-[8px] mx-0">International Shipping: Available to select countries. Delivery times vary by destination, typically ranging from 2-5 business days. Costs are calculated at checkout based on the weight of the order and the destination country. Additional customs fees, duties, or taxes may apply, which are the responsibility of the recipient.</li>
      <h2>Order Processing</h2>
      <li className="my-[8px] mx-0">Orders are processed within 1–2 business days of placement, excluding weekends and holidays.</li>
      <li className="my-[8px] mx-0">Once your order is processed, you will receive a confirmation email with tracking information (where available).</li>
      <li className="my-[8px] mx-0">Processing times may be extended during peak periods, such as holidays or promotional events. We will notify you via email if there are any delays.</li>
      <h2>Delivery Expectations</h2>
      <li className="my-[8px] mx-0">Delivery times are estimates and may vary due to factors such as weather, carrier delays, or customs processing for international orders.</li>
      <li className="my-[8px] mx-0">Fresh Teacher’s Bookshop is not responsible for delays caused by third-party carriers or unforeseen circumstances beyond our control.</li>
      <li className="my-[8px] mx-0">If your order has not arrived within the estimated delivery window, please contact our customer service team at freshteacheruganda256@gmail.com.</li>
      <h2>Lost or Damaged Shipments</h2>
      <li className="my-[8px] mx-0">If your order is lost or arrives damaged, please notify us within 14 days of the expected delivery date.</li>
      <li className="my-[8px] mx-0">For damaged items, please provide photographic evidence and a description of the issue. We will arrange for a replacement or refund, subject to availability.</li>
      <li className="my-[8px] mx-0">For lost shipments, we will work with the carrier to investigate and provide a resolution, which may include a replacement or refund.</li>
      <h2>Restrictions</h2>
      <li className="my-[8px] mx-0">Certain items, such as oversized books or special editions, may have limited shipping options due to size or weight constraints.</li>
      <li className="my-[8px] mx-0">We do not ship to P.O. boxes for expedited or international orders.</li>
      <li className="my-[8px] mx-0">Some regions may have additional shipping restrictions due to local regulations or carrier limitations. These will be indicated at checkout.</li>
      <h2>Contact Us</h2>
      <li className="my-[8px] mx-0">For any questions or concerns regarding our shipping policy or your order, please contact our customer service team at freshteacheruganda256@gmail.com or call us at +256786812837, Monday through Friday, 9:00 AM to 5:00 PM EAT.</li>
      <li className="my-[8px] mx-0">Fresh Teacher’s Bookshop reserves the right to update or modify this Shipping Policy at any time. Changes will be effective upon posting to our website.</li>
      <h2>Eligibility for Returns and Exchanges</h2>
      <p>Fresh Teacher’s Bookshop, located in Kampala, Uganda, accepts returns and exchanges for items purchased through our online store, subject to the following conditions:</p>
      <li className="my-[8px] mx-0">Timeframe: Items must be returned or exchanged within 14 days of the delivery date.</li>
      <li className="my-[8px] mx-0">Condition: Items must be unused, in their original packaging, and in the same condition as received. Books must not have markings, creases, or other damage.</li>
      <li className="my-[8px] mx-0">Proof of Purchase: A valid order confirmation or receipt is required for all returns and exchanges.</li>
      <li className="my-[8px] mx-0">Non-Returnable Items: Special orders, personalized items, e-books, and gift cards are not eligible for return or exchange unless defective.</li>
      <h2>Return Process</h2>
      <li className="my-[8px] mx-0">Initiating a Return: Contact our customer service team at freshteacheruganda256@gmail.com or call +256786812837 within 14 days of delivery to request a return. Provide your order number and a brief description of the reason for the return.</li>
      <li className="my-[8px] mx-0">Return Shipping: Customers are responsible for return shipping costs unless the item is defective or the return is due to an error on our part (e.g., incorrect item shipped). We recommend using a trackable shipping method, as we are not responsible for items lost during return transit.</li>
      <li className="my-[8px] mx-0">Inspection: Once the returned item is received at our facility in Kampala, we will inspect it to ensure it meets the eligibility criteria. This process typically takes 3–5 business days.</li>
      <h2>Refunds</h2>
      <li className="my-[8px] mx-0">Eligibility: Refunds will be issued for eligible returns once the item is received and inspected.</li>
      <li className="my-[8px] mx-0">Refund Method: Refunds will be processed to the original payment method used at purchase. Processing times may vary depending on the payment provider, but we aim to complete refunds within 5–7 business days of approval.</li>
      <li className="my-[8px] mx-0">Shipping Costs: Original shipping costs are non-refundable unless the return is due to our error or a defective item.</li>
      <h2>Exchanges</h2>
      <li className="my-[8px] mx-0">Eligibility: Exchanges are subject to the same conditions as returns. We will exchange an item for the same title or another item of equal value, subject to availability.</li>
      <li className="my-[8px] mx-0">Process: Contact our customer service team to request an exchange. If the replacement item is of higher value, you will be responsible for the price difference. If the replacement item is of lower value, we will issue a refund for the difference.</li>
      <li className="my-[8px] mx-0">Shipping for Exchanges: For exchanges due to customer preference, the customer is responsible for shipping costs both ways. For defective items or errors on our part, we will cover shipping costs for the replacement.</li>
      <h2>Defective or Incorrect Items</h2>
      <li className="my-[8px] mx-0">If you receive a defective or incorrect item, please notify us within 14 days of delivery by emailing freshteacheruganda256@gmail.com with photographic evidence and a description of the issue.</li>
      <li className="my-[8px] mx-0">We will provide a prepaid return label (for shipments within Uganda) or reimburse reasonable shipping costs (for international shipments) and arrange for a replacement or refund, subject to availability.</li>
      <h2>International Returns</h2>
      <li className="my-[8px] mx-0">International customers are responsible for return shipping costs unless the return is due to a defective item or an error on our part.</li>
      <li className="my-[8px] mx-0">Additional customs fees, duties, or taxes incurred during the return process are the responsibility of the customer.</li>
      <li className="my-[8px] mx-0">Please allow additional time for international returns to be processed due to varying transit times.</li>
      <h2>Contact Us</h2>
      <li className="my-[8px] mx-0">For any questions or concerns regarding our Return and Exchange Policy or to initiate a return or exchange, please contact our customer service team at freshteacheruganda256@gmail.com or call +256786812837, Monday through Friday, 9:00 AM to 5:00 PM EAT.</li>
      <li className="my-[8px] mx-0">Fresh Teacher’s Bookshop reserves the right to update or modify this Return and Exchange Policy at any time. Changes will be effective upon posting to our website.</li>
    </section>
  );
}

