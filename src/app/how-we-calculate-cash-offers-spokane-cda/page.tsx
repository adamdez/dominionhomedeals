import { OfferComment } from "@/components/sell/SellerVoices";
import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import Link from "next/link";
import { CashOfferMathSection, VerifyCashBuyerSection } from "@/components/sell/TrustAndOfferSections";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "How We Calculate Cash Offers in Spokane & CDA",
  description:
    "See how Dominion Homes looks at repairs, costs, timing, and when a cash offer may or may not be better than listing.",
  alternates: { canonical: `${SITE.url}/how-we-calculate-cash-offers-spokane-cda` },
  openGraph: {
    ...sellerShare,
    title: "How We Calculate Cash Offers in Spokane & CDA",
    description:
      "A simple guide to cash offers for Spokane and Coeur d'Alene area sellers.",
    url: `${SITE.url}/how-we-calculate-cash-offers-spokane-cda`,
    type: "website",
  },
};

const comparisonRows = [
  ["Repairs", "Which repairs are already reflected in the price? Could the buyer or their lender still ask for work before closing?"],
  ["Costs and credits", "Who pays each closing cost? Could the buyer request a credit after an inspection?"],
  ["Belongings", "What can stay, who pays for hauling and when do I need to pick up the things I want to keep?"],
  ["Timing", "Which dates are in the agreement? What could move the closing date, and when do I hand over the keys?"],
] as const;

export default function CashOfferGuidePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE.url },
          { name: "How We Calculate Cash Offers", url: `${SITE.url}/how-we-calculate-cash-offers-spokane-cda` },
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE.url}/how-we-calculate-cash-offers-spokane-cda#webpage`,
            name: "How We Calculate Cash Offers in Spokane & CDA",
            url: `${SITE.url}/how-we-calculate-cash-offers-spokane-cda`,
            about: { "@id": `${SITE.url}/#business` },
            publisher: { "@id": `${SITE.url}/#business` },
          }),
        }}
      />

      <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-stone-50 via-amber-50/40 to-stone-50" />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-forest-500">Behind the offer</p>
          <h1 className="mt-3 font-display text-hero text-ink-700 text-balance">
            How We Calculate Cash Offers in Spokane &amp; CDA
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-400">
            A roof that needs replacing can change an offer. Ask us which repairs we counted, what we think they’ll cost and what might change the price after we walk through.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/#get-offer" className="btn-primary">
              Request a cash offer
            </Link>
            <a href={"tel:+1" + SITE.phone.replace(/\D/g, "")} className="btn-secondary">
              Call Logan at {SITE.phone}
            </a>
          </div>
        </div>
      </section>

      <CashOfferMathSection onGuide />
      <OfferComment />

      <section className="section-wrap">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-widest text-forest-500">Comparing offers</p>
          <h2 className="mt-2 font-display text-display text-ink-600 text-balance">
            What would each sale ask of you?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-400">
            Listing may bring a higher price. The asking price alone can’t tell you what you’ll keep or how long it will take. Ask an agent and a direct buyer the same questions and compare their written answers.
          </p>

          <dl className="mt-8 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
            {comparisonRows.map(([goal, question]) => (
              <div className="grid gap-2 p-5 sm:grid-cols-[1fr_3fr]" key={goal}>
                <dt className="font-bold text-ink-600">{goal}</dt>
                <dd className="text-ink-500">{question}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <VerifyCashBuyerSection />
    </>
  );
}
