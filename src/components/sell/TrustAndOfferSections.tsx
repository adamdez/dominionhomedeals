import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/constants";
import { SELLER_PROOF } from "@/lib/sell-proof";

const offerFactors = [
  {
    title: "After-repair value",
    body: "We look at nearby sales and what the house could be worth after repairs.",
  },
  {
    title: "Work to be done",
    body: "A ceiling stain could mean an old leak or a roof that still needs work. Tell us what you know, even if you’re unsure.",
  },
  {
    title: "Holding and resale costs",
    body: "Taxes, utilities, insurance, closing costs, and resale risk are part of the math.",
  },
  {
    title: "Time until resale",
    body: "A three-week cleanup and a winter of repairs mean different amounts of time paying bills on an empty house.",
  },
] as const;

const verifyItems = [
  "Ask who will pay for the house. Dominion may buy directly or another investor may take our place and pay us a fee. Ask what happens if that buyer backs out.",
  "Use a real title or escrow company.",
  "Ask for written terms, deadlines, and any cancellation rights.",
  "Do not pay upfront fees or sign under pressure.",
] as const;

const BBB_DYNAMIC_SEAL_URL =
  "https://seal-alaskaoregonwesternwashington.bbb.org/logo/ruhzbal/dominion-group-llc-1000200797.png";

export function SellerProofBand() {

  return (
    <section className="border-y border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-5 rounded-xl border border-[#005f86]/20 bg-[#005f86]/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={SITE.profiles.bbbBusiness}
              target="_blank"
              rel="noreferrer"
              aria-label="View Dominion Group LLC's BBB Business Profile"
              className="group inline-flex w-fit shrink-0 rounded-lg bg-white p-3 shadow-sm ring-1 ring-[#005f86]/15 transition-transform hover:scale-[1.02]"
            >
              <span className="relative block h-[90px] w-[200px] overflow-hidden">
                <Image
                  src={BBB_DYNAMIC_SEAL_URL}
                  alt="Dominion Group LLC is a BBB Accredited Business"
                  width={400}
                  height={90}
                  unoptimized
                  className="h-[90px] w-[400px] max-w-none transition-transform duration-300 group-hover:-translate-x-1/2 group-focus-visible:-translate-x-1/2"
                />
              </span>
            </a>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#005f86]">BBB Accredited Business</p>
              <h2 className="mt-1 font-display text-2xl text-ink-600">A verified commitment to trust.</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-400">
                Dominion Homes, operated by Dominion Group LLC, has been BBB Accredited since August 19, 2026 and has
                committed to BBB&apos;s standards for honest advertising, transparency, and marketplace trust.
              </p>
            </div>
          </div>
          <a
            href={SITE.profiles.bbbBusiness}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-lg border border-[#005f86]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#005f86] transition-colors hover:bg-[#005f86] hover:text-white"
          >
            View BBB profile
          </a>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-forest-500">Verified Local Profile</p>
            <h2 className="mt-2 font-display text-xl text-ink-600">Google Business Profile</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-400">
              The phone and business information should match what you see here.
            </p>
            <a
              href={SITE.profiles.googleBusiness}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex text-sm font-semibold text-forest-600 underline-offset-4 hover:underline"
            >
              View Google profile
            </a>
          </div>

          <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-forest-500">Owner-Led</p>
            <h2 className="mt-2 font-display text-xl text-ink-600">{SELLER_PROOF.founder.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-400">
              You work with a local buyer serving Spokane County and Kootenai County.
            </p>
            <Link href="/about" className="mt-4 inline-flex text-sm font-semibold text-forest-600 underline-offset-4 hover:underline">
              Meet the team
            </Link>
          </div>

          <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-forest-500">Title Closing</p>
            <h2 className="mt-2 font-display text-xl text-ink-600">Clear paperwork</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-400">
              Closings run through title so documents, payoffs, and funds are handled clearly.
            </p>
            <Link href="/how-we-work" className="mt-4 inline-flex text-sm font-semibold text-forest-600 underline-offset-4 hover:underline">
              See the process
            </Link>
          </div>

          <div className="rounded-xl border border-stone-200 bg-amber-50 p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-600">Who buys it?</p>
            <h2 className="mt-2 font-display text-xl text-ink-600">Two Spokane County sales</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Dominion bought one house. An investor paid us a fee to take our place on the other.
            </p>
            <Link href="/stories" className="mt-4 inline-flex text-sm font-semibold text-forest-600 underline underline-offset-4">
              See both houses
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CashOfferMathSection({ onGuide = false }: { onGuide?: boolean } = {}) {
  return (
    <section className="border-y border-stone-200 bg-stone-100/50">
      <div className="section-wrap">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-forest-500">Offer Math</p>
          <h2 className="mt-2 font-display text-display text-ink-600 text-balance">
            What goes into the price?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-400">
            We start with nearby sales, account for the work and costs ahead, and leave room for a profit. Ask which homes we compared yours with.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {offerFactors.map((item) => (
            <article key={item.title} className="rounded-xl border border-stone-200 bg-white p-5">
              <h3 className="font-display text-lg text-ink-600">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-400">{item.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link href={onGuide ? "/stories" : "/how-we-calculate-cash-offers-spokane-cda"} className="btn-secondary !py-3 text-sm">
            {onGuide ? "See who bought two local houses" : "Read the full offer guide"}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function VerifyCashBuyerSection() {
  return (
    <section className="section-wrap">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-forest-500">Protect Yourself</p>
          <h2 className="mt-2 font-display text-display text-ink-600 text-balance">
            How to check out a cash buyer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-400">
            You should be able to slow down, check the details, and compare options. A legitimate buyer will not make
            that hard.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {verifyItems.map((item) => (
            <div key={item} className="rounded-xl border border-stone-200 bg-white p-5">
              <p className="text-sm leading-relaxed text-ink-500">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
