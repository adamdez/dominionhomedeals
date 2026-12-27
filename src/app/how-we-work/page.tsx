import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import Link from "next/link";
import { SmsDisclosure } from "@/components/consent/SmsDisclosure";
import { PrioritySellerLinks } from "@/components/seo/PrioritySellerLinks";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";

export const metadata: Metadata = {
  title: "How We Buy Houses for Cash in Spokane & CDA",
  description:
    "Call Logan before giving an address. Find out how a Spokane cash offer is put together and what to verify about the buyer and closing date.",
  alternates: { canonical: "https://www.dominionhomedeals.com/how-we-work" },
  openGraph: {
    ...sellerShare,
    title: "How We Buy Houses for Cash | Dominion Homes",
    description: "Ask how a direct offer works, who will buy, which costs to check and how to agree on a closing date.",
    url: "https://www.dominionhomedeals.com/how-we-work",
    type: "website",
  },
};

const steps = [
  {
    number: "01",
    time: "First call",
    title: "Start with the house",
    description:
      "Call Logan at 509-822-5460. You can ask about your situation before giving an address. The callback form asks for the address so we know which house to look at.",
    details: [
      "Tell us which town the house is in",
      "Mention any repairs you’re worried about",
      "Let Logan know if you have a deadline",
    ],
  },
  {
    number: "02",
    time: "Offer review",
    title: "Ask how we priced the house",
    description:
      "We look at nearby sales and the work the house needs. Ask which repairs are already in the price and what we still need to check on a visit.",
    details: [
      "Agree on a time to see the property",
      "We explain how we arrived at the price",
      "Zero pressure if it is not the right fit",
    ],
  },
  {
    number: "03",
    time: "Before signing",
    title: "Check the terms and dates",
    description:
      "Tell Logan when you need the money and when you can hand over the keys. Ask whether Dominion plans to buy directly or another investor may take our place for a fee. A change of buyer can affect the date.",
    details: [
      "Check who will fund the purchase",
      "Confirm each side’s closing costs in writing",
      "Agree on cleanup, payment and key handover",
    ],
  },
] as const;

const faqs = [
  {
    q: "How do you determine your offer price?",
    a: "We look at recent comparable sales in your area, the condition of the property, likely repair costs, and the local market. We walk you through the logic so nothing feels hidden.",
  },
  {
    q: "Do I have to pay any fees or commissions?",
    a: "We do not charge an agent commission. Ask for the written offer to show the closing costs each party pays. When another investor takes our place, that investor pays our assignment fee.",
  },
  {
    q: "What if my house needs major repairs?",
    a: "That is fine. We buy houses in any condition, including houses with roof issues, foundation problems, fire damage, clutter, or years of deferred maintenance.",
  },
  {
    q: "How fast can you actually close?",
    a: "That depends on funding and title work. Tell us when you need the money and ask the closing office to check the timing. A change of buyer can affect the date.",
  },
  {
    q: "Are you real estate agents?",
    a: "No. Dominion Homes, operated by Dominion Group LLC, is a real estate investment company. Sometimes we buy a house ourselves. Sometimes another investor takes our place as buyer and pays us a fee. We are not licensed real estate agents or brokers, and this is not a solicitation for listings.",
  },
  {
    q: "What areas do you buy in?",
    a: "We buy across Spokane County, WA and Kootenai County, ID, including Spokane, Spokane Valley, Cheney, Airway Heights, Mead, Deer Park, Post Falls, Coeur d'Alene, Hayden, and Rathdrum.",
  },
  {
    q: "Is there any obligation if I fill out the form?",
    a: "None. Getting a cash offer from us is completely free and there is no obligation to move forward.",
  },
] as const;

const comparisons = [
  { label: "Fees", us: "Dominion charges no agent commission. Ask about any investor fee.", traditional: "Review the listing agreement and the buyer’s requests." },
  { label: "Repairs", us: "Ask which work is already reflected in the offer.", traditional: "Check what the buyer or lender may require." },
  { label: "Access", us: "Agree on a walkthrough before anyone visits.", traditional: "Discuss showings and inspection access." },
  { label: "Timing", us: "Confirm funding and the date in writing.", traditional: "Allow for marketing, negotiations and the buyer’s financing." },
  { label: "Closing costs", us: "Check what each party agrees to pay.", traditional: "Check closing charges and credits to the buyer." },
  { label: "If plans change", us: "Ask what happens if another investor backs out.", traditional: "Review the financing, appraisal and inspection conditions." },
] as const;

export default function HowWeWorkPage() {
  return (
    <>
      <FaqJsonLd faqs={faqs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Sell Your House Fast for Cash in Spokane & CDA",
            description:
              "How to request an offer, review the price and check the terms before signing.",
            step: steps.map((step, index) => ({
              "@type": "HowToStep",
              position: index + 1,
              name: step.title,
              text: step.description,
            })),
          }),
        }}
      />
      <section className="relative bg-cream-50 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-forest-600">How It Works</p>
          <h1 className="font-display text-display text-ink-700 text-balance">Here is how selling to us works</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-400">
            Tell us about the house, get an offer, and choose whether it works for you. No repairs, showings, or pressure.
          </p>
        </div>
      </section>

      <PrioritySellerLinks
        eyebrow="Seller Guides"
        title="Find the page that matches your situation"
        intro="These guides explain fast sales, cash buyers, as-is homes, and local area questions."
      />

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5">
          <div className="space-y-16 md:space-y-24">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`flex flex-col gap-8 md:flex-row md:items-start md:gap-16 ${
                  index % 2 !== 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex shrink-0 flex-col items-center md:w-48 md:items-start">
                  <span className="font-display text-[5rem] font-bold leading-none text-forest-100">{step.number}</span>
                  <span className="mt-2 inline-flex rounded-full bg-forest-50 px-3 py-1 text-sm font-medium text-forest-700">
                    {step.time}
                  </span>
                </div>

                <div className="flex-1">
                  <h2 className="font-display text-2xl text-ink-700 md:text-3xl">{step.title}</h2>
                  <p className="mt-4 text-ink-400 leading-relaxed">{step.description}</p>
                  <ul className="mt-6 space-y-3">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3 text-ink-500">
                        <svg className="mt-0.5 h-5 w-5 shrink-0 text-forest-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center md:mt-24">
            <Link
              href="/#get-offer"
              className="btn-primary text-lg"
            >
              Start Step 1 - It&apos;s Free
            </Link>
            <p className="mt-3 text-sm text-ink-300">Takes about 60 seconds. No obligation. Local team calls you.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-sage-100 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-5">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-sage-100 bg-cream-50 p-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-forest-600">Seller Guide</p>
              <h2 className="mt-2 font-display text-3xl text-ink-700">Want more detail before you decide?</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-400">
                If you are still comparing options, the guide walks through when a direct sale makes sense, what to ask
                a buyer, and what tends to matter most to sellers in real situations.
              </p>
              <Link
                href="/sell/guide"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest-600 transition-colors hover:text-forest-700"
              >
                Read the seller guide
                <span aria-hidden="true">-&gt;</span>
              </Link>
            </div>

            <div className="rounded-2xl border border-sage-100 bg-white p-7 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wider text-forest-600">Examples</p>
              <h2 className="mt-2 font-display text-3xl text-ink-700">See common seller situations.</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-400">
                See the two houses and check which buyer took title in each sale.
              </p>
              <Link
                href="/stories"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest-600 transition-colors hover:text-forest-700"
              >
                Read seller stories
                <span aria-hidden="true">-&gt;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream-50 py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-forest-600">Know Your Options</p>
            <h2 className="mt-2 font-display text-display text-ink-600 text-balance">Our cash offer vs. listing with an agent</h2>
            <p className="mx-auto mt-4 max-w-2xl text-ink-400">
              Both are valid paths. We want you to make the right choice for your situation, so here is the honest side-by-side.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-2xl border border-sage-200 bg-white shadow-sm">
            <div className="grid grid-cols-3 border-b border-sage-100 bg-forest-600 text-white">
              <div className="px-5 py-4 text-sm font-medium" />
              <div className="px-5 py-4 text-center text-sm font-bold">Sell to Dominion Homes</div>
              <div className="px-5 py-4 text-center text-sm font-medium">List with an Agent</div>
            </div>
            {comparisons.map((row, index) => (
              <div
                key={row.label}
                className={`grid grid-cols-3 ${index < comparisons.length - 1 ? "border-b border-sage-100" : ""} ${
                  index % 2 === 0 ? "bg-white" : "bg-cream-50/50"
                }`}
              >
                <div className="px-5 py-4 text-sm font-medium text-ink-600">{row.label}</div>
                <div className="px-5 py-4 text-center text-sm font-semibold text-forest-700">{row.us}</div>
                <div className="px-5 py-4 text-center text-sm text-ink-400">{row.traditional}</div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-ink-300">
            If listing makes more sense for you, we will say so. We would rather earn your trust than force a sale.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-forest-600">Common Questions</p>
            <h2 className="mt-2 font-display text-display text-ink-600">Frequently asked questions</h2>
          </div>

          <div className="mt-12 divide-y divide-sage-100">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-6">
                <summary className="marker:[font-size:0] flex cursor-pointer items-center justify-between text-lg font-medium text-ink-600 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <svg className="ml-4 h-5 w-5 shrink-0 text-forest-500 transition-transform group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </summary>
                <p className="mt-4 leading-relaxed text-ink-400">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-700 py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="font-display text-display text-white text-balance">Ready to see what your home is worth?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-forest-200">
            No obligation. No pressure. Fill out the form or call/text us and one of us will get back to you.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/#get-offer"
              className="btn-primary text-lg"
            >
              Get My Cash Offer
            </Link>
            <a
              href="sms:5098225460"
              className="inline-flex items-center gap-2 text-lg font-medium text-white/90 transition hover:text-white"
            >
              Or text us: 509-822-5460
            </a>
          </div>
          <SmsDisclosure tone="dark" />
        </div>
      </section>
    </>
  );
}
