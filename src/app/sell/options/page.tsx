import { SellerContactRow } from "@/components/sell/TextQuestion";
import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { SellerOptionsJourneyTracker } from "@/components/analytics/SellerOptionsJourneyTracker";
import { LeadForm } from "@/components/forms/LeadForm";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { SellStickyBar } from "@/components/sell/SellStickyBar";
import { SITE } from "@/lib/constants";
import { getSellerOptionsLanding, type SellerOptionsSearchParams } from "@/lib/seller-options-landing";

export const metadata: Metadata = {
  title: "Help Deciding How to Sell Your Spokane or Coeur d'Alene House",
  description:
    "Need to sell soon or unsure where to start? Talk through selling as-is, listing with an agent, repairs, and closing costs with Logan in Spokane and North Idaho.",
  alternates: { canonical: `${SITE.url}/sell/options` },
  openGraph: {
    ...sellerShare,
    title: "Need Help Deciding How to Sell?",
    description:
      "A local conversation about your house, your timing, and your options in Spokane and the Coeur d'Alene area. Understand the choices before deciding what comes next.",
    url: `${SITE.url}/sell/options`,
    type: "website",
  },
};

const PRIORITIES = [
  { title: "Price", copy: "Listing may bring a higher price. Our offer accounts for repairs and leaves room for a profit." },
  { title: "Repairs and cleanup", copy: "We can see the house with the work unfinished. We’ll discuss what can stay before you arrange a cleanout." },
  { title: "Moving day", copy: "Logan can work back from your move to see if there’s time to close. The closing office can confirm when you’ll get paid." },
] as const;

const PATHS = [
  {
    title: "List as-is with an agent",
    bestFor: "Listing may bring a higher price. Buyers may ask for credits and a lender may require repairs.",
  },
  {
    title: "Repair and list",
    bestFor: "Repairs take time and money. A higher sale price may not cover both.",
  },
  {
    title: "Direct as-is offer",
    bestFor: "You can skip public showings. Our offer may be lower because we allow for repairs and profit.",
  },
  {
    title: "A different closing arrangement",
    bestFor: "Need more time to move? Staying after closing takes a written agreement and may delay part of your payment.",
  },
] as const;

const NET_ROWS = [
  ["Sale price", "What a buyer might pay as the house stands", "What a buyer might pay after the work", "What the written offer actually says"],
  ["Repairs and cleanup", "Work you choose or agree to in the contract", "Work you arrange or pay for", "Usually reflected in the offer"],
  ["Agent fees and seller costs", "Subtract fees and costs you agree to pay", "Subtract fees and costs you agree to pay", "Check which costs the agreement says you pay"],
  ["Bills while you wait", "Allow for the time it takes to sell", "Include repair time as well as sale time", "Check the timing and costs in the agreement"],
  ["What you could keep", "As-is sale price minus your costs and payoffs", "Repaired sale price minus your costs and payoffs", "Offer price minus your costs and payoffs"],
] as const;

export default async function SellerOptionsPage({
  searchParams,
}: {
  searchParams: Promise<SellerOptionsSearchParams>;
}) {
  // Render the matching message on the server for people and ad crawlers alike.
  // The existing ad URLs already carry the four approved utm_content values.
  const landing = getSellerOptionsLanding(await searchParams);
  const isDeadline = landing.key === "deadline_feasibility_v1";
  const priorities = landing.priorities.length ? landing.priorities : PRIORITIES;
  const paths = landing.pathOrder.map((index) => PATHS[index]);
  const phoneClean = SITE.phone.replace(/\D/g, "");

  return (
    <>
      <SellerOptionsJourneyTracker />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE.url },
          { name: "Sell Your House", url: `${SITE.url}/sell` },
          { name: "Compare Selling Options", url: `${SITE.url}/sell/options` },
        ]}
      />

      <section data-seller-landing={landing.key} data-intent-lane={landing.lane} className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-stone-50 via-forest-50/30 to-amber-50/30" />
        <div className="pointer-events-none absolute -right-20 -top-24 h-[420px] w-[420px] rounded-full bg-forest-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
            <div className="pt-2">
              <FadeIn>
                <p className="mb-5 text-sm font-semibold text-forest-600">Spokane &amp; Coeur d’Alene</p>
              </FadeIn>
              <FadeIn delay={80}>
                <h1 className="font-display text-[2.5rem] leading-[1.08] text-ink-700 text-balance sm:text-[3rem] lg:text-[3.5rem]">
                  {landing.headline}
                </h1>
              </FadeIn>
              <FadeIn delay={160}>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-500">
                  {landing.introduction}
                </p>
                {landing.lane !== "urgent" && (
                  <a href="#compare" className="inline-flex min-h-[44px] items-center font-semibold text-forest-600 underline underline-offset-4">
                    Compare listing and a cash offer ↓
                  </a>
                )}
              </FadeIn>
              <FadeIn delay={240}>
                <div id="sell-soon" className="mt-2 scroll-mt-28 border-t border-forest-200 pt-4">
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-16 w-16 shrink-0 rounded-full bg-cover bg-center" style={{backgroundImage:"url(/images/seller-home/logan.webp)"}} />
                    <div className="text-base text-ink-600">
                      <strong className="block">Logan Anyan</strong>Co-owner of Dominion Homes
                    </div>
                  </div>
                  <SellerContactRow />
                  <div className="mt-1 flex flex-wrap items-center gap-x-5 font-semibold text-forest-600">
                    <a href="#get-options" className="inline-flex min-h-[44px] items-center underline underline-offset-4">
                      {landing.actionLabel} →
                    </a>
                  </div>
                  {landing.lane !== "general" && (
                    <div className="mt-3">
                      <h2 className="font-display text-xl text-ink-600">{landing.focusTitle}</h2>
                      <p className="mt-1 text-base leading-relaxed text-ink-500">{landing.focusCopy}</p>
                    </div>
                  )}
                </div>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-500">
                  No obligation to accept an offer. We&apos;re a home-buying and
                  wholesale business, not a real estate brokerage or independent
                  adviser. Listing with an agent may be the better choice.
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={200} direction="left">
              <div id="get-options" data-seller-measurement="journey_v2"
                data-seller-revision={isDeadline ? "deadline_feasibility_v1" : landing.key === "options_net_tradeoffs" ? "options_handoff_v1" : "original"}
                className="scroll-mt-24 [&_.text-ink-300]:text-ink-500">
                <LeadForm
                  intro={landing.formIntro}
                  addressLabel="What's the address of the house?"
                  submitLabel={landing.actionLabel}
                  submissionFlow="seller_options_v1"
                  requirePropertyState
                  deadlineFocused={isDeadline}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 id="conversation-heading" className="font-display text-display text-ink-600 text-balance">
              {landing.prioritiesHeading}
            </h2>
            {isDeadline ? <p className="mt-4 max-w-3xl leading-relaxed text-ink-500">A direct offer may be lower than what a buyer would pay if you listed the house.</p> : null}
          </FadeIn>
          <a href="#compare" className="inline-flex min-h-[44px] items-center font-semibold text-forest-600 underline underline-offset-4">
            Compare ways to sell →
          </a>
          <dl className="mt-4 border-b border-stone-200">
            {priorities.map(item => (
              <div className="grid gap-2 border-t border-stone-200 py-5 md:grid-cols-[1fr_2fr] md:gap-8" key={item.title}>
                <dt className="font-display text-xl text-ink-600">{item.title}</dt>
                <dd className="max-w-prose text-base leading-relaxed text-ink-500">{item.copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="compare" className="section-wrap scroll-mt-24">
        <FadeIn>
          <div className="text-center">
            <h2 className="mt-2 font-display text-display text-ink-600 text-balance">
              Should you list or sell directly?
            </h2>
          </div>
        </FadeIn>
        <div className="mx-auto mt-8 max-w-4xl border-b border-stone-200">
          {paths.map((path) => (
            <article className="grid gap-2 border-t border-stone-200 py-5 md:grid-cols-[1fr_2fr] md:gap-8" key={path.title}>
              <h3 className="font-display text-xl text-ink-600">{path.title}</h3>
              <p className="text-base leading-relaxed text-ink-500">{path.bestFor}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-stone-200 bg-stone-100/60 py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="mt-2 font-display text-display text-ink-600 text-balance">
              Which costs come out of the sale?
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-500">
              A listing price can change after an inspection or a request for closing costs. The closing office can estimate what you’d keep from each written offer after paying off the mortgage and other bills.
            </p>
          </FadeIn>

          <details className="mt-4">
            <summary className="cursor-pointer py-3 text-lg font-semibold text-forest-700">Compare costs side by side</summary>
            <div role="region" aria-label="Compare three ways to sell. Scroll sideways for more columns." tabIndex={0} className="mt-8 overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-700 [&_td]:text-ink-500">
              <table className="w-full min-w-[680px] text-left text-sm leading-relaxed">
                <caption className="sr-only">Compare what you could keep and the costs of three ways to sell</caption>
                <thead className="bg-forest-50 text-ink-600">
                  <tr>
                    <th scope="col" className="px-5 py-4">Compare</th>
                    <th scope="col" className="px-5 py-4">List as-is</th>
                    <th scope="col" className="px-5 py-4">Repair and list</th>
                    <th scope="col" className="px-5 py-4">Direct offer</th>
                  </tr>
                </thead>
                <tbody>
                  {NET_ROWS.map(([label, asIsListing, listing, direct]) => (
                    <tr key={label} className="border-t border-stone-200 align-top">
                      <th scope="row" className="px-5 py-4 font-semibold text-ink-600">{label}</th>
                      <td className="px-5 py-4 text-ink-400">{asIsListing}</td>
                      <td className="px-5 py-4 text-ink-400">{listing}</td>
                      <td className="px-5 py-4 text-ink-400">{direct}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      <section className="section-wrap">
        <div className="grid gap-8 lg:grid-cols-2">
          <FadeIn>
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-8 sm:p-10">
              <h2 className="mt-3 font-display text-3xl text-ink-600">How we price your house</h2>
              <p className="mt-4 leading-relaxed text-ink-500">
                We start with what the house might sell for after repairs. We allow for the work and the cost of owning and reselling the house. We also leave room for a profit.
              </p>
              <Link href="/how-we-calculate-cash-offers-spokane-cda" className="mt-6 inline-flex text-sm font-semibold text-forest-600 hover:text-forest-700">
                See how Dominion calculates offers →
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={120}>
            <div className="rounded-2xl border border-stone-200 bg-white p-8 sm:p-10">
              <h2 className="mt-3 font-display text-3xl text-ink-600">Who would buy the house?</h2>
              <p className="mt-4 leading-relaxed text-ink-500">
                Dominion Homes is a home-buying and wholesale business,
                not a licensed real estate brokerage or independent adviser.
              </p>
              <p className="mt-4 leading-relaxed text-ink-500">
                We may purchase directly or assign a purchase agreement to another buyer;
                we are not always the final buyer. We seek a profit from purchases
                or assignments. Your written agreement should make the buyer,
                assignment rights, price, timing, and responsibilities clear.
                Different closing arrangements depend on the details and are never guaranteed.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-500">
                This page is a starting point, not legal, tax, financial, title, or
                brokerage advice. Get advice from the appropriate licensed professional
                before relying on a special arrangement or making your final decision.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-wrap pt-0">
        <FadeIn>
          <div className="rounded-2xl bg-forest-600 px-7 py-14 text-center sm:px-14">
            <h2 className="font-display text-display text-white text-balance">Want to ask about your house?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-forest-100">
              Call Logan or leave your number and the address so he can look up the house before calling back.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a href="#get-options" className="btn-primary">{landing.actionLabel}</a>
              <a href={`tel:${phoneClean}`} className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">
                Call {SITE.phone}
              </a>
            </div>
          </div>
        </FadeIn>
      </section>

      <SellStickyBar actionHref="#get-options" actionLabel={landing.stickyLabel} />
    </>
  );
}
