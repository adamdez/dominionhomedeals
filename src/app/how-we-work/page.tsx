import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import Link from "next/link";
import { SmsDisclosure } from "@/components/consent/SmsDisclosure";
import { SellerContactRow } from "@/components/sell/TextQuestion";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";

export const metadata: Metadata = {
  title: "How We Buy Houses for Cash in Spokane & CDA",
  description:
    "Call Logan before giving an address. Find out how a Spokane cash offer is put together and what to verify about the buyer and closing date.",
  alternates: { canonical: "https://www.dominionhomedeals.com/how-we-work" },
  openGraph: {
    ...sellerShare,
    title: "How We Buy Houses for Cash | Dominion Homes",
    description:
      "Ask how a direct offer works, who will buy, which costs to check and how to agree on a closing date.",
    url: "https://www.dominionhomedeals.com/how-we-work",
    type: "website",
  },
};

const steps = [
  {
    title: "The first call",
    description:
      "Logan asks about the house and your timing. If you want an offer you can arrange a visit together.",
  },
  {
    title: "The price",
    description:
      "We look at nearby sales and the work your house needs. Our offer allows for costs and profit. You can take time to decide.",
  },
  {
    title: "Closing",
    description:
      "The written agreement covers the price and dates. The closing office can explain costs and when you’ll get paid. A change of buyer can delay closing.",
  },
] as const;

const faqs = [
  {
    q: "How do you determine your offer price?",
    a: "We start with what the house might sell for after repairs. We allow for the work and the cost of owning and reselling the house. We also leave room for a profit.",
  },
  {
    q: "Do I have to pay any fees or commissions?",
    a: "We do not charge an agent commission. Ask for the written offer to show the closing costs each party pays. When another investor takes our place, that investor pays our assignment fee.",
  },
  {
    q: "What if my house needs major repairs?",
    a: "You can show us the house as it is. A leaking roof or a cracked foundation will affect the price but you don’t have to fix it first.",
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
    a: "No. The form asks Logan to call you. There’s no charge for an offer and you can turn it down.",
  },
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
      <article className="local-page fieldbook pt-14 sm:pt-16">
        <div className="local-layout">
          <div>
            <h1 className="font-display">
              How we buy houses in Spokane and North Idaho
            </h1>
            <p className="bookintro">
              We can see your house before you fix it up or move anything out.
            </p>
            <SellerContactRow />
            <Link
              className="inline-flex min-h-[44px] items-center"
              href="/#get-offer"
            >
              Request a call about an offer →
            </Link>
            <p>
              We may buy it ourselves or another investor may pay us a fee to
              take our place. You may not know the final buyer when you sign.
            </p>
          </div>
          <aside>
            {steps.map((step) => (
              <div key={step.title}>
                <h2 className="font-display">{step.title}</h2>
                <p>{step.description}</p>
              </div>
            ))}
            <Link href="/stories">See two local houses sold as is →</Link>
          </aside>
        </div>
      </article>
      <section className="border-t border-stone-200 bg-white py-12">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-display text-ink-600">
            About the offer
          </h2>
          <div className="flex flex-wrap gap-5 mt-4 font-semibold text-forest-700 underline underline-offset-4">
            <Link
              className="py-3"
              href="/how-we-calculate-cash-offers-spokane-cda"
            >
              How we calculate the price
            </Link>
            <Link className="py-3" href="/#compare">
              Compare a cash offer with listing
            </Link>
            <Link className="py-3" href="/sell/guide">
              Seller guide
            </Link>
          </div>
          <div className="mt-4 divide-y divide-sage-100">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-6">
                <summary className="marker:[font-size:0] flex cursor-pointer items-center justify-between text-lg font-medium text-ink-600 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <svg
                    className="ml-4 h-5 w-5 shrink-0 text-forest-500 transition-transform group-open:rotate-45"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v16m8-8H4"
                    />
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
          <h2 className="font-display text-display text-white text-balance">
            Have a question for Logan?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-forest-200">
            You can ask about the house before you decide whether to sell.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/#get-offer" className="btn-primary text-lg">
              Request a call from Logan
            </Link>
            <a
              href="sms:5098225460"
              className="inline-flex items-center gap-2 text-lg font-medium text-white/90 transition hover:text-white"
            >
              Text us at 509-822-5460
            </a>
          </div>
          <SmsDisclosure tone="dark" />
        </div>
      </section>
    </>
  );
}
