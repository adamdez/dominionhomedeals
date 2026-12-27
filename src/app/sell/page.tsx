import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import Image from "next/image";
import { SmsDisclosure } from "@/components/consent/SmsDisclosure";
import { LeadForm } from "@/components/forms/LeadForm";
import { FadeIn } from "@/components/animations/FadeIn";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { PrioritySellerLinks } from "@/components/seo/PrioritySellerLinks";
import { Situations } from "@/components/sections/Situations";
import { SellerProofSection } from "@/components/sell/SellerProofSection";
import { SellStickyBar } from "@/components/sell/SellStickyBar";
import { SellTrustStrip } from "@/components/sell/SellTrustStrip";
import { CashOfferMathSection, SellerProofBand, VerifyCashBuyerSection } from "@/components/sell/TrustAndOfferSections";
import { SITE, PROCESS_STEPS, TEAM, SELL_PAGE_FAQS } from "@/lib/constants";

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

function CheckIcon({ className = "h-4 w-4 text-forest-400" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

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

const SELL_TRUST_STATS = [
  { value: "As-Is", label: "No Repairs Needed" },
  { value: "Direct", label: "No commission to us" },
  { value: "Timing", label: "Discuss your deadline" },
  { value: "Local", label: "Spokane-Based Team" },
] as const;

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
                <div className="trust-badge mb-5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest-500 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-forest-500" />
                  </span>
                  Local Spokane cash home buyers
                </div>
              </FadeIn>

              <FadeIn delay={80}>
                <h1 className="font-display text-hero text-ink-700 text-balance">
                  Sell Your Spokane or CDA House
                  <br />
                  <span className="text-forest-500">As-Is.</span>
                </h1>
              </FadeIn>

              <FadeIn delay={120}>
                <SellTrustStrip />
              </FadeIn>

              <FadeIn delay={160}>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-400 sm:text-lg">
                  You can call Logan before sharing the address. We consider
                  houses as they sit across Spokane County and North Idaho.
                  Dominion may buy directly or another investor may take our
                  place and pay us a fee.
                </p>
              </FadeIn>

              <FadeIn delay={240}>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a href="#get-offer" className="btn-primary">
                    Request a call from Logan
                  </a>
                  <a
                    href={`tel:${phoneClean}`}
                    className="btn-secondary inline-flex items-center gap-2"
                  >
                    <PhoneIcon />
                    Call {SITE.phone}
                  </a>
                </div>
                <SmsDisclosure className="mx-0 max-w-lg text-left" />
              </FadeIn>

              <FadeIn delay={320}>
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-300">
                  {[
                    "No agent commission to us",
                    "Any condition",
                    "Talk through your deadline",
                    "Call, text, or use the form",
                  ].map((item) => (
                    <span key={item} className="flex items-center gap-1.5">
                      <CheckIcon />
                      {item}
                    </span>
                  ))}
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={200} direction="left">
              <div id="get-offer" className="scroll-mt-24">
                <LeadForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <SellerProofBand />

      <SellerProofSection angle="default" />

      <PrioritySellerLinks
        eyebrow="Compare Your Options"
        title="Choose the page closest to your situation"
        intro="Some sellers need speed. Some want to compare cash buyers. Some just want to know who buys houses locally."
        className="border-b border-stone-200 bg-stone-100/50"
      />

      <section className="border-y border-stone-200 bg-white py-10">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {SELL_TRUST_STATS.map((stat) => (
              <FadeIn key={stat.label}>
                <div className="text-center">
                  <div className="mt-1 font-display text-2xl text-ink-600 md:text-3xl">
                    {stat.value}
                  </div>
                  <p className="mt-1 text-xs font-medium text-ink-300">{stat.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CashOfferMathSection />

      <VerifyCashBuyerSection />

      <section className="section-wrap">
        <FadeIn>
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-forest-500">
              Simple And Straightforward
            </p>
            <h2 className="mt-2 font-display text-display text-ink-600 text-balance">
              Three Steps. That&apos;s It.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-ink-400">
              We keep it simple because selling your home should not feel like
              another full-time job.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((step, index) => (
            <FadeIn key={step.number} delay={index * 120}>
              <div className="group rounded-2xl border border-stone-200 bg-white p-6 card-lift">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-500 font-display text-lg text-white shadow-sm transition-transform group-hover:scale-105">
                    {step.number}
                  </span>
                  <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-semibold text-forest-600">
                    {step.duration}
                  </span>
                </div>
                <h3 className="font-display text-lg text-ink-600">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{step.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={400}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href="#get-offer" className="btn-primary">
              Request a call from Logan
            </a>
            <a
              href={`sms:${phoneClean}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-400 transition-colors hover:text-forest-600"
            >
              <PhoneIcon />
              Or text us: {SITE.phone}
            </a>
          </div>
          <SmsDisclosure />
        </FadeIn>
      </section>

      <section className="border-y border-stone-200 bg-stone-100/50">
        <div className="section-wrap">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <FadeIn>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-forest-500">
                  Why It Matters
                </p>
                <h2 className="mt-2 font-display text-display text-ink-600 text-balance">
                  We&apos;re Not A Call Center.
                  <br />
                  We&apos;re Your Neighbors.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-400">
                  Most companies in this space feel remote, scripted, or hard to pin
                  down. Sellers can tell the difference fast.
                </p>
                <p className="mt-3 text-base leading-relaxed text-ink-400">
                  We work directly in Spokane and North Idaho, we know these neighborhoods, and we keep
                  the process direct. If a cash sale is not the right fit, we would
                  rather say that clearly than push a bad deal.
                </p>
                <ul className="mt-5 space-y-2.5">
                  {[
                    "Based in Spokane",
                    "We meet sellers face-to-face",
                    "Ask which title office will handle your sale",
                    "Ask what could change the price after a visit",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-forest-500" />
                      <span className="text-sm text-ink-500">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={200} direction="left">
              <div className="mx-auto grid max-w-xs grid-cols-2 gap-4 lg:mx-0">
                {TEAM.map((member) => (
                  <div key={member.name} className="rounded-2xl bg-white p-5 text-center shadow-soft">
                    <div className="relative mx-auto mb-3 h-16 w-16 overflow-hidden rounded-full ring-4 ring-forest-50">
                      <Image
                        src={member.image}
                        alt={`${member.name} headshot`}
                        fill
                        sizes="64px"
                        className="object-cover"
                        quality={72}
                      />
                    </div>
                    <p className="text-sm font-semibold text-ink-600">{member.name.split(" ")[0]}</p>
                    <p className="text-[11px] text-ink-300">{member.role}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <Situations />

      <section className="section-wrap">
        <FadeIn>
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-forest-500">
              Common Questions
            </p>
            <h2 className="mt-2 font-display text-display text-ink-600 text-balance">
              Straight Answers. No Runaround.
            </h2>
          </div>
        </FadeIn>

        <div className="mx-auto mt-10 max-w-3xl space-y-4">
          {SELL_PAGE_FAQS.map((faq, index) => (
            <FadeIn key={faq.q} delay={index * 60}>
              <div className="rounded-xl border border-stone-200 bg-white p-5">
                <h3 className="font-display text-base text-ink-600">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{faq.a}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section-wrap">
        <FadeIn>
          <div className="relative overflow-hidden rounded-2xl bg-ink-600 px-7 py-14 text-center sm:px-14">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-forest-500/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-amber-400/10 blur-2xl" />

            <h2 className="font-display text-display text-white text-balance">
              Ready To See What Your Home Is Worth?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-base text-stone-400">
              No obligation. No pressure. Fill out the form, call, or send a text.
              One of us will get back to you directly.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a href="#get-offer" className="btn-primary">
                Request a call from Logan
              </a>
              <a
                href={`sms:${phoneClean}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-300 transition-colors hover:text-amber-400"
              >
                <PhoneIcon />
                Or text us: {SITE.phone}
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
