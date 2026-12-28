import { SellerContactRow } from "@/components/sell/TextQuestion";
import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import Link from "next/link";
import { SmsDisclosure } from "@/components/consent/SmsDisclosure";
import { FadeIn } from "@/components/animations/FadeIn";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Spokane Seller Guide to Cash Offers and Listing",
  description:
    "Compare listing with a cash offer in Spokane or North Idaho. Find out what to ask about an inherited house, repairs or tenants before choosing a buyer.",
  alternates: { canonical: `${SITE.url}/sell/guide` },
  openGraph: {
    ...sellerShare,
    title: "Spokane Seller Guide",
    description:
      "Read the local seller guide before you decide. Compare a direct cash sale, understand the process, and learn what to ask any buyer.",
    url: `${SITE.url}/sell/guide`,
    type: "website",
  },
};

const START_HERE = [
  {
    title: "Inherited property",
    copy: "Selling from out of town while the house is still full.",
    href: "/sell/inherited",
  },
  {
    title: "Sell as-is",
    copy: "See what you can leave behind and who pays for cleanup.",
    href: "/sell/as-is",
  },
  {
    title: "Foreclosure notice",
    copy: "Find out who can confirm a deadline and where to get independent help.",
    href: "/sell/foreclosure",
  },
  {
    title: "Selling a rental",
    copy: "Talk through lease dates and access before arranging a visit.",
    href: "/sell/landlord",
  },
] as const;

export default function SellerGuidePage() {
  const phoneClean = SITE.phone.replace(/\D/g, "");

  return (
    <>
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-stone-50 via-forest-50/20 to-stone-50" />
        <div className="pointer-events-none absolute -top-24 -right-16 h-[380px] w-[380px] rounded-full bg-forest-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8">
          <FadeIn>
            <p className="mb-4 text-sm font-semibold text-forest-600">Spokane seller guide</p>
          </FadeIn>

          <FadeIn delay={80}>
            <h1 className="font-display text-display text-ink-700 text-balance">
              Should you list or take a cash offer?
            </h1>
          </FadeIn>

          <FadeIn delay={160}>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-ink-400">
              You can sell either way without fixing up the house. Listing may bring a higher price. Our offer reflects repairs and leaves room for profit.
            </p>
          </FadeIn>

          <FadeIn delay={240}>
            <div className="mx-auto max-w-[392px]"><SellerContactRow /></div>
            <Link className="inline-flex min-h-[44px] items-center font-semibold text-forest-700 underline underline-offset-4" href="/#get-offer">Request a call about an offer →</Link>
            <p className="mx-auto mt-3 max-w-xl text-ink-500">We may buy your house or another investor may pay us a fee to take our place.</p>
            <details className="mx-auto max-w-xl">
              <summary className="cursor-pointer py-3 text-sm font-semibold text-forest-700">About optional text updates</summary>
              <SmsDisclosure />
            </details>
          </FadeIn>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white py-12">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {START_HERE.map((item, index) => (
              <FadeIn key={item.href} delay={index * 70}>
                <Link
                  href={item.href}
                  className="block rounded-2xl border border-stone-200 bg-stone-50 p-5 transition-colors hover:border-forest-300 hover:bg-forest-50"
                >
                  <h2 className="mt-3 font-display text-2xl text-ink-600">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-400">
                    {item.copy}
                  </p>
                </Link>
              </FadeIn>
            ))}
          </div>
          <p className="mt-6"><Link href="/sell/compare-offers" className="inline-flex min-h-[44px] items-center font-semibold text-forest-700 underline underline-offset-4">Printable sheet for comparing two offers →</Link></p>
          <Link className="mt-5 inline-flex min-h-[44px] items-center font-semibold text-forest-700 underline underline-offset-4" href="/sell/options">
            Compare repair costs and timing →
          </Link>
        </div>
      </section>

      <nav aria-label="How an offer works" className="mx-auto flex max-w-5xl flex-wrap gap-x-8 px-6 font-semibold text-forest-700 underline underline-offset-4">
        <Link className="py-3" href="/how-we-work">What happens when you call</Link>
        <Link className="py-3" href="/stories">Two local sales</Link>
        <Link className="py-3" href="/how-we-calculate-cash-offers-spokane-cda">How we price a house</Link>
      </nav>

      <section className="section-wrap">
        <FadeIn>
          <div className="relative overflow-hidden rounded-2xl bg-ink-600 px-7 py-14 text-center sm:px-14">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-forest-500/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-amber-400/10 blur-2xl" />

            <h2 className="font-display text-display text-white text-balance">
              Have a question for Logan?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-stone-400">
              You can ask about your house before you decide whether you want an offer.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href="/#get-offer" className="btn-primary">
                Request a cash offer
              </Link>
              <a
                href={`sms:${phoneClean}`}
                className="text-sm font-semibold text-stone-300 transition-colors hover:text-amber-400"
              >
                Text us at {SITE.phone}
              </a>
            </div>
            <SmsDisclosure tone="dark" />
          </div>
        </FadeIn>
      </section>
    </>
  );
}
