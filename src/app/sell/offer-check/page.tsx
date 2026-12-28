import { SellerContactRow } from "@/components/sell/TextQuestion"
import type { Metadata } from 'next'
import { MetaSellerQualifier, MetaSellerFormJump } from '@/components/forms/MetaSellerQualifier'
import { SITE } from '@/lib/constants'
import { META_SELLER_LANDINGS, META_MOVE_AFTER_COPY, META_MID_PROJECT_COPY, resolveMetaSellerVariant, usesMoveAfterMessage, usesMidProjectMessage } from '@/lib/meta-seller-landing'

export const metadata: Metadata = {
  title: 'Request an As-Is Cash Offer',
  description: 'Discuss an as-is property sale with Dominion Homes, whether you are ready now or still considering your options.',
  openGraph: {
    title: 'Request an As-Is Cash Offer',
    description: 'Discuss an as-is property sale with Dominion Homes, whether you are ready now or still considering your options.',
    url: `${SITE.url}/sell/offer-check`,
  },
  twitter: {
    title: 'Request an As-Is Cash Offer',
    description: 'Discuss an as-is property sale with Dominion Homes, whether you are ready now or still considering your options.',
  },
  alternates: { canonical: `${SITE.url}/sell/offer-check` },
  robots: { index: false, follow: false },
}

export default async function OfferCheckPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const query = await searchParams
  const variant = resolveMetaSellerVariant(query)
  const moveAfter = usesMoveAfterMessage(query, variant)
  const midProject = usesMidProjectMessage(query, variant)
  const copy = moveAfter ? META_MOVE_AFTER_COPY : midProject ? META_MID_PROJECT_COPY : META_SELLER_LANDINGS[variant]
  return (
    <main id="main-content" className="offer-check relative overflow-hidden py-7 sm:py-16">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-stone-50 via-forest-50/25 to-stone-50" />
      <div className="relative mx-auto grid max-w-6xl gap-7 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:px-8">
        <section className="pt-2 lg:sticky lg:top-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-500">Dominion Homes</p>
          <h1 className="mt-4 font-display text-[2rem] leading-tight text-ink-700 sm:text-5xl">
            {copy.headline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-400 sm:text-lg">
            {copy.intro}
          </p>
          <SellerContactRow />
          <MetaSellerFormJump variant={variant} />
          <p className="mt-3 max-w-md text-base leading-relaxed text-ink-500">
            We may buy the house or another investor may pay us a fee to take over the contract.
          </p>
          {moveAfter && (
            <div className="mt-5 rounded-2xl border border-forest-100 bg-white/80 p-4 text-sm leading-relaxed text-ink-500">
              <p className="font-semibold text-ink-600">A clear plan for closing and moving</p>
              <p className="mt-2">{META_MOVE_AFTER_COPY.terms}</p>
            </div>
          )}
          <div className="mt-7 hidden space-y-4 text-sm leading-relaxed text-ink-500 lg:block">
            <p><strong className="text-ink-600">What happens on the call?</strong><br />Logan usually calls back. He’ll ask about the house and when you’d like to move. You can decide together whether a visit would help.</p>
          </div>
          <details className="mt-4 rounded-2xl border border-stone-200 bg-white/70 p-4">
            <summary className="cursor-pointer text-sm font-semibold text-forest-600">How do you set the price?</summary>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">We allow for repairs and the cost of owning and reselling the house. Our price also leaves room for risk and profit. An agent can help you compare listing with and without repairs.</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">Listing with an agent may be a better fit. Dominion is a home-buying and wholesale business, not a real estate brokerage. We may purchase directly or assign a purchase agreement to another buyer.</p>
          </details>
          <details className="mt-4 rounded-2xl border border-stone-200 bg-white/70 p-4">
            <summary className="cursor-pointer text-sm font-semibold text-forest-600">Where and what we buy</summary>
          <ul className="mt-3 space-y-3 text-sm text-ink-400">
            <li>Spokane County, Washington</li>
            <li>Kootenai County, Idaho</li>
            <li>Site-built houses and manufactured homes with owned land</li>
          </ul>
          </details>
        </section>
        <MetaSellerQualifier variant={variant} />
      </div>
    </main>
  )
}
