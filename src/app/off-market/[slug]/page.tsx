import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SITE } from '@/lib/constants'
import {
  getOffMarketListing,
  getOffMarketSlugs,
  getSiteUrl,
  type OffMarketListing,
} from '@/lib/off-market-listings'
import { DealInterestForm } from '@/components/off-market/DealInterestForm'
import { ListingGallery } from '@/components/off-market/ListingGallery'
import { OffMarketStickyBar } from '@/components/off-market/OffMarketStickyBar'
import { LayoutStudy } from '@/components/off-market/LayoutStudy'

export function generateStaticParams() {
  return getOffMarketSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const l = getOffMarketListing(slug)
  if (!l) return { title: 'Listing' }
  const base = getSiteUrl()
  if (l.status === 'closed') {
    const title = `${l.title} — Offer closed`
    const description = 'This former off-market offer is closed.'
    const url = `${base}/off-market/${l.slug}`
    return {
      title,
      description,
      robots: { index: false, follow: false },
      openGraph: { title, description, url },
      twitter: { card: 'summary', title, description },
      alternates: { canonical: url },
    }
  }
  return {
    title: `${l.title} — ${l.locationLine}`,
    description: l.summary,
    robots: { index: false, follow: false },
    openGraph: {
      title: `${l.title} — ${l.priceDisplay}`,
      description: l.summary,
      url: `${base}/off-market/${l.slug}`,
      images: [{ url: l.cardImageSrc, width: 1200, height: 630 }],
    },
    alternates: { canonical: `${base}/off-market/${l.slug}` },
  }
}

function JsonLd({ l }: { l: OffMarketListing }) {
  const base = getSiteUrl()
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: `${l.title}, ${l.locationLine}`,
    description: l.summary,
    url: `${base}/off-market/${l.slug}`,
    image: `${base}${l.photos[0]?.src ?? l.cardImageSrc}`,
    ...(l.priceNumeric > 0
      ? { offers: { '@type': 'Offer', price: String(l.priceNumeric), priceCurrency: 'USD' } }
      : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: l.streetAddress,
      addressLocality: l.city,
      addressRegion: l.state,
      postalCode: l.zip,
      addressCountry: 'US',
    },
    seller: {
      '@type': 'Organization',
      name: SITE.legalName,
      telephone: l.contactPhone ?? SITE.phone,
      email: l.contactEmail ?? SITE.email,
      url: SITE.url,
    },
  }
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  )
}

export default async function OffMarketListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const l = getOffMarketListing(slug)
  if (!l) notFound()

  if (l.status === 'closed') {
    return (
      <section className="bg-stone-100 px-5 pb-16 pt-32 sm:px-6 sm:pb-24">
        <div className="mx-auto max-w-2xl rounded-2xl border border-stone-200 bg-white p-6 shadow-soft sm:p-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-forest-700">
            Former off-market offer
          </p>
          <h1 className="font-display text-3xl text-ink-600 sm:text-4xl">{l.title}</h1>
          <p className="mt-4 text-lg text-ink-500">This offer is closed.</p>
        </div>
      </section>
    )
  }

  const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(l.mapQuery)}&output=embed`
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.mapQuery)}`
  const earthUrl = `https://earth.google.com/web/search/${encodeURIComponent(`${l.streetAddress}, ${l.city}, ${l.state} ${l.zip}`)}`
  const countyUrl = l.countySearchUrl
  const countyLabel = l.countySearchLabel ?? 'County property search'
  const contactName = l.contactName ?? 'Dominion Homes'
  const contactPhone = l.contactPhone ?? SITE.phone
  const contactPhoneDisplay = l.contactPhoneDisplay ?? SITE.phone
  const contactEmail = l.contactEmail ?? SITE.email
  const primaryCtaLabel = l.primaryCtaLabel ?? 'Claim buy now'
  const secondaryCtaLabel = l.secondaryCtaLabel ?? `Text ${contactName} to claim`
  const smsBody =
    l.smsBody ?? `I want to claim ${l.streetAddress} at ${l.priceDisplay}.`
  const actionIntro =
    l.actionIntro ?? `Send your contact info and decision path. ${contactName} will respond as quickly as possible.`
  const dueDiligenceNote =
    l.dueDiligenceNote ??
    'Aerial and map layers are for convenience only. Property lines, acreage, easements, and condition must be verified by buyer with the county, title, park management, and qualified inspectors. This is a private off-market opportunity and not a retail MLS listing.'

  return (
    <>
      <JsonLd l={l} />
      <OffMarketStickyBar propertyTitle={l.title} phone={contactPhone} phoneDisplay={contactPhoneDisplay} />

      <section className="relative min-h-[56vh] overflow-hidden bg-[#0a1410] pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="absolute inset-0">
          <Image
            src={l.photos[0]?.src ?? l.cardImageSrc}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1410] via-[#0a1410]/75 to-[#0a1410]/35" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-xs text-white/70">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/off-market" className="hover:text-white transition-colors">
              Off-market
            </Link>
            <span>/</span>
            <span className="text-white/90">{l.title}</span>
          </nav>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-200/90">{l.eyebrow}</p>
          {l.status === 'draft' ? <p className="mb-4 rounded-lg bg-amber-100 px-4 py-2 text-sm text-amber-950">Private review. Pricing and room layout are being confirmed.</p> : null}
          <h1 className="font-display text-hero text-white text-balance max-w-4xl">{l.title}</h1>
          <p className="mt-3 text-lg text-stone-200">{l.locationLine}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {l.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-stone-100"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">
                {l.buyNowDisplay ? 'Buy Now option' : l.priceNumeric > 0 ? 'Asking price' : 'Status'}
              </p>
              <p className="font-display text-4xl font-semibold text-white sm:text-5xl">
                {l.buyNowDisplay ?? l.priceDisplay}
              </p>
              {l.buyNowDisplay ? (
                <p className="mt-1 text-sm font-semibold text-amber-100">Asking price: {l.priceDisplay}</p>
              ) : null}
              <p className="mt-2 max-w-xl text-sm text-stone-300">{l.conditionSummary}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#inquire"
                className="btn-primary whitespace-nowrap"
              >
                {primaryCtaLabel}
              </a>
              <a
                href={`sms:${contactPhone}?&body=${encodeURIComponent(smsBody)}`}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-white/30 px-8 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/10"
              >
                {secondaryCtaLabel}
              </a>
              <a
                href={`tel:${contactPhone}`}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-white/30 px-8 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/10"
              >
                Call {contactPhoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="Property page sections" className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-6 px-5 py-4 text-sm font-semibold text-forest-800 sm:px-6 lg:px-8">
          <a href="#property" className="underline underline-offset-4">1. Property photos and facts</a>
          {l.compLinks?.length ? <a href="#comparables" className="underline underline-offset-4">2. Comparable properties</a> : null}
        </div>
      </nav>
      <section id="property" aria-labelledby="property-title" className="scroll-mt-24 bg-stone-100">
        <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-6 lg:px-8">
          <h2 id="property-title" className="font-display text-heading text-ink-600">1. The property</h2>
        </div>
      {l.galleryNote ? <p className="bg-stone-100 px-5 pt-6 text-center text-sm text-ink-500">{l.galleryNote}</p> : null}
      <ListingGallery photos={l.photos} prioritySrc={l.photos[0]?.src} />


      <section className="border-t border-stone-200 bg-stone-50">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:gap-4">
            {[
              { label: 'Beds', value: l.beds },
              { label: 'Baths', value: l.baths },
              { label: 'Sq ft', value: l.sqft },
              { label: 'Lot', value: l.lot },
              { label: 'Built', value: l.year },
            ].map((row) => (
              <div
                key={row.label}
                className="rounded-2xl border border-stone-200/90 bg-white px-4 py-4 text-center shadow-soft"
              >
                <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-400">{row.label}</p>
                <p className="mt-1 font-display text-lg font-semibold text-ink-600">{row.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-heading text-ink-600 mb-5">Highlights</h2>
                <ul className="space-y-3">
                  {l.highlights.map((h) => (
                    <li key={h.text} className="flex gap-3 text-sm text-ink-500 leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-500" />
                      {h.text}
                    </li>
                  ))}
                </ul>
              </div>
              {l.buyerOptions?.length ? (
                <div>
                  <h2 className="font-display text-heading text-ink-600 mb-5">Why buyers may like it</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {l.buyerOptions.map((option) => (
                      <div key={option.title} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-soft">
                        <h3 className="font-display text-lg font-semibold text-ink-700">{option.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-500">{option.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
              <details className="rounded-2xl border border-stone-200 p-5">
                <summary className="cursor-pointer font-display text-xl font-semibold text-ink-600 mb-5">Full property facts and sources</summary>
                <div className="overflow-hidden rounded-2xl border border-stone-200">
                  <table className="w-full text-sm">
                    <tbody>
                      {l.facts.map(([k, v], i) => (
                        <tr key={k} className={i % 2 === 0 ? 'bg-stone-50' : 'bg-white'}>
                          <td className="w-2/5 px-5 py-3 font-semibold text-ink-500">{k}</td>
                          <td className="px-5 py-3 text-ink-600">{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {l.sourceNote ? (
                  <p className="mt-3 rounded-xl border border-stone-200 bg-white px-4 py-3 text-xs leading-relaxed text-ink-500">
                    {l.sourceNote}
                  </p>
                ) : null}
                {countyUrl ? (
                  <a
                    href={countyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex text-sm font-semibold text-forest-700 underline decoration-forest-300 underline-offset-4 transition hover:text-forest-500"
                  >
                    {countyLabel}
                  </a>
                ) : null}
              </details>
              {l.layoutStudy ? <details className="rounded-2xl border border-stone-200 p-5"><summary className="mb-5 cursor-pointer font-display text-xl font-semibold text-ink-600">Floor plan and proposed changes</summary><LayoutStudy {...l.layoutStudy} /></details> : null}

            </div>


          </div>
        </div>
      </section>

      <details className="bg-[#0f1f14] py-8">
        <summary className="mx-auto max-w-6xl cursor-pointer px-5 font-display text-xl text-white sm:px-6 lg:px-8">Location and inspection notes</summary>
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <h2 className="font-display text-display text-white mb-3">{l.neighborhoodTitle}</h2>
          <p className="max-w-2xl text-forest-100/90 leading-relaxed mb-10">{l.neighborhoodBody}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {l.distanceChips.map((c) => (
              <div
                key={c.label}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-center backdrop-blur-sm"
              >
                <p className="font-display text-lg font-semibold text-white">{c.value}</p>
                <p className="text-xs text-stone-400 mt-1">{c.label}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-forest-300 mb-3">Map</h3>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-black shadow-elevated">
                <iframe
                  title="Property location map"
                  src={mapsEmbed}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="mt-2 text-xs text-stone-500">
                Approximate location for planning — verify access and boundaries independently.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-amber-200/95 hover:text-amber-100 underline underline-offset-2"
                >
                  Open in Google Maps
                </a>
                <a
                  href={earthUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-amber-200/95 hover:text-amber-100 underline underline-offset-2"
                >
                  Open in Google Earth
                </a>
                {countyUrl ? (
                  <a
                    href={countyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-amber-200/95 hover:text-amber-100 underline underline-offset-2"
                  >
                    {countyLabel}
                  </a>
                ) : null}
              </div>

            </div>
            <div className="flex flex-col justify-center rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
              <h3 className="font-display text-xl text-white mb-3">Due diligence</h3>
              <p className="text-sm text-stone-300 leading-relaxed">
                {dueDiligenceNote}
              </p>
            </div>
          </div>
        </div>
      </details>

      </section>

              {l.compLinks?.length ? (
                <section id="comparables" aria-labelledby="comparables-title" className="scroll-mt-24 bg-[#0a1410] py-12 lg:py-16">
                  <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
                  <h2 id="comparables-title" className="font-display text-heading text-white mb-3">
                    2. Comparable properties
                  </h2>
                  {l.arv ? (
                    <div className="mb-8 grid gap-6 rounded-2xl border border-amber-200/30 bg-white/5 p-6 md:grid-cols-[220px_1fr]">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-amber-200">Estimated after repair value</p>
                        <p className="mt-2 font-display text-4xl text-white">{l.arv.value}</p>
                        <p className="mt-2 text-sm text-stone-300">Existing home after renovation</p>
                      </div>
                      <div>
                        <p className="text-sm leading-relaxed text-stone-200">{l.arv.rationale}</p>
                        <p className="mt-3 text-sm leading-relaxed text-stone-300">{l.arv.assumptions}</p>
                      </div>
                    </div>
                  ) : null}
                  <p className="mb-5 text-sm leading-relaxed text-stone-300">Compare the acreage and outbuildings as well as the home. Listed square footage may include finished basement space. Asking prices are not closed sale prices.</p>
                  {(['sold', 'active'] as const).map((status) => {
                    const comps = (l.compLinks ?? []).filter((comp) => comp.status === status)
                    return comps.length ? (
                      <div key={status} className="mt-5">
                        <h3 className="mb-3 text-lg font-semibold text-white">{status === 'sold' ? 'Recently sold' : 'Currently listed'}</h3>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {comps.map((comp) => (
                            <article key={comp.href} className="rounded-xl border border-white/10 bg-white/5 p-4">
                              <p className="text-xs uppercase tracking-wide text-stone-300">{status === 'sold' ? 'Sold price' : 'Asking price'}</p>
                              <p className="mt-1 text-xl font-semibold text-white">{comp.price}</p>
                              <a href={comp.href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-amber-200 underline underline-offset-4 hover:text-amber-100">{comp.label}</a>
                              <p className="mt-2 text-xs text-stone-400">{comp.dateLabel}</p>
                              <p className="mt-3 text-sm text-stone-200">{comp.details}</p>
                              <p className="mt-2 text-sm leading-relaxed text-stone-300">{comp.comparison}</p>
                              {comp.sourceHref ? <a href={comp.sourceHref} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs text-amber-200 underline underline-offset-4 hover:text-amber-100">View sale history</a> : null}
                            </article>
                          ))}
                        </div>
                      </div>
                    ) : null
                  })}
                  {l.compsCheckedAt ? <p className="mt-4 text-xs text-stone-400">Sources checked {l.compsCheckedAt}. Prices and availability can change. Open each listing for its latest details.</p> : null}
                  </div>
                </section>
              ) : null}

      <section className="bg-stone-100 py-14">
        <div className="mx-auto max-w-2xl px-5 sm:px-6">
            <div className="lg:col-span-1">
              <div id="inquire" className="scroll-mt-28 lg:scroll-mt-32" />
              <div className="lg:sticky lg:top-28">
                <div className="rounded-2xl border border-stone-200/90 bg-white p-1 shadow-elevated">
                  <div className="rounded-[14px] bg-forest-800 px-6 py-6">
                    <h2 className="font-display text-lg font-semibold text-white">{primaryCtaLabel}</h2>
                    <p className="mt-2 text-xs leading-relaxed text-stone-300">
                      {actionIntro}
                    </p>
                  </div>
                  <div className="px-5 py-6">
                    {l.status === 'draft' ? <p className="text-sm leading-relaxed text-ink-500">The inquiry form will be enabled when this page is released. Contact details and the final asking price are under review.</p> : (
                    <DealInterestForm
                      address={l.streetAddress}
                      city={l.city}
                      state={l.state}
                      zip={l.zip}
                      landingPage={`/off-market/${l.slug}`}
                      source={l.leadSource}
                      propertyLabel={l.title}
                      submitLabel={l.submitLabel ?? 'Claim / ask Adam'}
                      variant="prestige"
                      contactName={contactName}
                      contactPhone={contactPhone}
                      contactPhoneDisplay={contactPhoneDisplay}
                    />
                    )}
                  </div>
                </div>
                <div className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50/90 px-5 py-4 text-center">
                  <p className="text-xs font-semibold text-amber-900/90">Prefer to talk first?</p>
                  <a
                    href={`tel:${contactPhone}`}
                    className="mt-1 inline-block font-display text-lg font-semibold text-forest-800 hover:text-forest-600"
                  >
                    {contactPhoneDisplay}
                  </a>
                </div>
              </div>
            </div>
        </div>
      </section>

      <div className="border-t border-stone-200 bg-stone-200/80">
        <div className="mx-auto max-w-6xl px-5 py-6 text-center text-xs text-ink-500 leading-relaxed">
          This is a private off-market opportunity, not a retail MLS listing. Property details are provided for
          informational purposes. Buyer is encouraged to conduct independent due diligence. Questions:{' '}
          <a href={`mailto:${contactEmail}`} className="underline underline-offset-2 hover:text-ink-700">
            {contactEmail}
          </a>
          .
        </div>
      </div>
    </>
  )
}
