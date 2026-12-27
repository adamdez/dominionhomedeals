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
    a: "Ask a local agent what they’d do to show the house as it sits. Ask us what we’d take on. Compare the work, the dates and the conditions in writing so everyone sees the same choices.",
  },
  {
    q: "Can the furniture stay?",
    a: "Tell us what you’d like to leave. Ask us to spell out which items the buyer will take, who pays for hauling and the last day you can pick up anything you’re keeping.",
  },
  {
    q: "Who would actually buy the house?",
    a: "Dominion may buy it directly or assign the agreement to another investor who pays us a fee. You may not know the final buyer when you sign. If a date matters, ask who will fund the purchase and what happens if that buyer steps away.",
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
            <p className="bookintro">You can call Logan while the dishes are still in the cabinets.</p>
            <p>We consider cash offers on inherited houses as they sit. If you live hours away, start with the trip you’re trying to avoid. We can talk through what can stay before you rent a truck.</p>
            <p className="border-l-2 border-forest-500 pl-4">Dominion may buy directly or another investor may take our place and pay us a fee.</p>
            <div className="flex flex-wrap gap-5 items-center">
              <a className="btn-primary" href={"tel:+1" + SITE.phone.replace(/\D/g, "")}>Call Logan at {SITE.phone}</a>
              <Link href="/#get-offer">Ask for a call</Link>
            </div>
            <p>Logan usually returns calls Monday through Saturday, 7 am to 8 pm Pacific. Sundays are limited.</p>
          </div>
          <aside>
            <h2>Before anyone empties a room</h2>
            <p>Ask whoever has a key to take a picture from the doorway. Have each family member mark what they want to pick up. Give anything you’re unsure about its own list.</p>
            <p>Pay special attention to papers, family photos and anything tucked inside the furniture.</p>
            <Link href="/sell/as-is#walkthrough">Make a room-by-room list →</Link>
          </aside>
        </div>
        <div className="local-layout">
          <section>
            <h2>What needs to happen first?</h2>
            <p>It might be one last visit with your family, a meeting with the estate’s attorney or simply finding out what an offer would look like. Tell Logan which one matters to you.</p>
            <p><Link href="/#story">See how two local sales worked →</Link></p>
            <p><Link href="/#compare">Questions to ask before you decide →</Link></p>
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
