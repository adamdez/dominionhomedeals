import { SellerContactRow } from "@/components/sell/TextQuestion";
import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { SITE } from "@/lib/constants";

const title = "Selling an inherited house in Spokane from out of town";
const description = "Ask Logan about an inherited Spokane house before you book a flight or hire a cleanout crew. Talk through family keepsakes, access and who can sign.";
const url = SITE.url + "/sell/inherited";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { ...sellerShare, title, description, url, type: "website" }
};

const questions = [
  {
    q: "Do I have to drive over for the first conversation?",
    a: "No. Tell Logan which town the house is in and who has a key. If a visit makes sense, we’ll work out who can let us in and who needs to give permission first.",
  },
  {
    q: "Can I call if the estate is still in probate?",
    a: "Yes. You can ask about a sale while the paperwork is underway. Before counting on a closing date, ask the title company or the estate’s attorney who can sign and which documents they still need.",
  },
  {
    q: "What if my brother wants to list it?",
    a: "You can ask an agent what it would take to list the house as it sits. We can put our offer in writing so you can both compare the costs and timing.",
  },
  {
    q: "Can the furniture stay?",
    a: "Possibly. We can discuss what you’d like to leave and who would pay for hauling. Get the pickup date in writing for anything you’re keeping.",
  },
  {
    q: "Who would actually buy the house?",
    a: "We may buy the house or another investor may take our place and pay us a fee. You might not know the final buyer when you sign. A change of buyer could delay closing.",
  },
];

export default function InheritedPropertyPage() {
  return (
    <>
      <FaqJsonLd faqs={questions} />
      <BreadcrumbJsonLd items={[{ name: "Home", url: SITE.url }, { name: title, url }]} />
      <article className="local-page fieldbook">
        <div className="local-layout">
          <div>
            <Link href="/sell/as-is">← Selling as is</Link>
            <h1>Inherited a house in Spokane?</h1>
            <p className="bookintro">You can ask for an offer from out of town. The house can still be full.</p>
            <SellerContactRow />
            <Link className="inline-flex min-h-[44px] items-center" href="/#get-offer">Request a call about an offer →</Link>
            <p className="border-l-2 border-forest-500 pl-4">Dominion may buy directly or another investor may take our place and pay us a fee.</p>
            <p>Logan usually returns calls Monday through Saturday, 7 am to 8 pm Pacific. Sundays are limited.</p>
          </div>
          <aside>
            <h2>Keeping family belongings</h2>
            <p>If you need another trip for furniture or photos we can discuss a pickup date before you agree to sell.</p>
            <Link href="/sell/as-is#walkthrough">What can stay in the house?</Link>
          </aside>
        </div>
        <div className="local-layout">
          <section>
            <h2>Local sales and probate</h2>
            <p><Link href="/#story">See how two local sales worked →</Link></p>
            <p><Link href="/#compare">Selling directly or listing →</Link></p>
            <p><Link href="/sell-house-probate-spokane">Selling during probate in Spokane →</Link></p>
          </section>
          <section>
            <h2>Questions from out of town</h2>
            {questions.map(({q, a}) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </section>
        </div>
      </article>
    </>
  );
}
