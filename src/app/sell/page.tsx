import { SellerContactRow } from "@/components/sell/TextQuestion";
import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import { SmsDisclosure } from "@/components/consent/SmsDisclosure";
import { LeadForm } from "@/components/forms/LeadForm";
import { FadeIn } from "@/components/animations/FadeIn";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import Link from "next/link";
import { SellerProofSection } from "@/components/sell/SellerProofSection";
import { SellStickyBar } from "@/components/sell/SellStickyBar";
import { SellerProofBand } from "@/components/sell/TrustAndOfferSections";
import { SITE, SELL_PAGE_FAQS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Sell Your Spokane or CDA House As-Is",
  description:
    "Local Spokane and Coeur d'Alene cash home buyers. Ask for an as-is offer and check who pays for repairs and closing.",
  alternates: { canonical: `${SITE.url}/sell` },
  openGraph: {
    ...sellerShare,
    title: "Sell Your Spokane or CDA House As-Is",
    description:
      "Local team buys houses in any condition across Spokane County. Ask about repairs and who would buy your house.",
    url: `${SITE.url}/sell`,
    type: "website",
  },
};

function PhoneIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}

function SellStructuredData() {
  const pageUrl = `${SITE.url}/sell`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "Sell Your Spokane or CDA House As-Is",
    description: metadata.description,
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Spokane County, WA" },
      { "@type": "AdministrativeArea", name: "Kootenai County, ID" },
    ],
    serviceType: "As-is cash home buying",
    url: pageUrl,
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "Sell Your Spokane or CDA House As-Is",
    description: metadata.description,
    dateModified: "2026-12-27",
    inLanguage: "en-US",
    isAccessibleForFree: true,
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${pageUrl}#service` },
    publisher: { "@id": `${SITE.url}/#business` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
    </>
  );
}

export default function SellPage() {
  const phoneClean = SITE.phone.replace(/\D/g, "");

  return (
    <>
      <SellStructuredData />
      <FaqJsonLd faqs={SELL_PAGE_FAQS} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE.url },
          { name: "Sell Your House", url: `${SITE.url}/sell` },
        ]}
      />

      <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-stone-50 via-forest-50/20 to-stone-50" />
        <div className="pointer-events-none absolute -top-20 -right-20 h-[400px] w-[400px] rounded-full bg-forest-100/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-[350px] w-[350px] rounded-full bg-amber-100/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="pt-2">
              <FadeIn>
                <p className="mb-5 text-sm font-semibold text-forest-600">Cash offers in Spokane County and North Idaho</p>
              </FadeIn>

              <FadeIn delay={80}>
                <h1 className="font-display text-hero text-ink-700 text-balance">
                  Sell your house <span className="text-forest-500">as is.</span>
                </h1>
              </FadeIn>

              <FadeIn delay={160}>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-400 sm:text-lg">
                  You can ask for a cash offer before you fix anything or move out. There’s no charge.
                </p>
              </FadeIn>

              <FadeIn delay={240}>
                <SellerContactRow />
                <a href="#get-offer" className="inline-flex lg:hidden min-h-[44px] items-center font-semibold text-forest-600 underline underline-offset-4">
                  Request a call about an offer →
                </a>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-500">
                  Dominion may buy the house or another investor may pay us a fee to take over the contract.
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={200} direction="left">
              <div id="get-offer" className="scroll-mt-24">
                <LeadForm />
                <SmsDisclosure className="max-w-lg text-left" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <SellerProofSection angle="default" />
      <SellerProofBand />
      <section className="section-wrap">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 font-display text-display text-ink-600">Selling to Dominion</h2>
          {SELL_PAGE_FAQS.map(({ q, a }) => (
            <details className="border-t border-stone-300" key={q}>
              <summary className="cursor-pointer py-4 text-lg font-semibold text-forest-700">{q}</summary>
              <p className="pb-5 leading-relaxed text-ink-500">{a}</p>
            </details>
          ))}
          <nav aria-label="More about the offer" className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-semibold text-forest-600 underline underline-offset-4">
            <Link className="py-3" href="/how-we-calculate-cash-offers-spokane-cda">How we set the price</Link>
            <Link className="py-3" href="/how-we-work">What happens after you call</Link>
            <Link className="py-3" href="/cash-home-buyers-spokane">Checking a cash offer</Link>
          </nav>
        </div>
      </section>
      <section className="section-wrap">
        <FadeIn>
          <div className="relative overflow-hidden rounded-2xl bg-ink-600 px-7 py-14 text-center sm:px-14">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-forest-500/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-amber-400/10 blur-2xl" />

            <h2 className="font-display text-display text-white text-balance">
              Want to talk about your house?
            </h2>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a href="#get-offer" className="btn-primary">
                Request a call from Logan
              </a>
              <a
                href={`sms:${phoneClean}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-300 transition-colors hover:text-amber-400"
              >
                <PhoneIcon />
                Text us at {SITE.phone}
              </a>
            </div>
            <SmsDisclosure tone="dark" />
          </div>
        </FadeIn>
      </section>

      <SellStickyBar />
    </>
  );
}
