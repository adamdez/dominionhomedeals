import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/constants";

const offerFactors = [
  {
    title: "Nearby sales",
    body: "What did similar houses sell for after the work was done?",
  },
  {
    title: "Work to be done",
    body: "A stain on the ceiling could mean an old leak or a roof that still needs work. Those are different repair bills.",
  },
  {
    title: "Costs before resale",
    body: "We allow for insurance and property taxes as well as the cost of buying and reselling the house.",
  },
  {
    title: "Time to do the work",
    body: "A winter of repairs in Spokane can mean months of heating bills on an empty house.",
  },
] as const;

const verifyItems = [
  "Who will pay for the house? Can I see proof of funds?",
  "Which title or escrow company will handle the money?",
  "Where does the agreement list the deadlines and cancellation rights?",
  "Could a change of buyer delay my closing?",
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
              <h2 className="mt-1 font-display text-2xl text-ink-600">Look us up under Dominion Group LLC.</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-400">
                Dominion Group LLC does business as Dominion Homes.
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

      </div>
    </section>
  );
}

export function CashOfferMathSection({ onGuide = false }: { onGuide?: boolean } = {}) {
  return (
    <section className="border-y border-stone-200 bg-stone-100/50">
      <div className="section-wrap">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mt-2 font-display text-display text-ink-600 text-balance">
            What goes into the price?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-400">
            We look at what the house might sell for after repairs. Our offer has to cover the work and the costs of selling it again with room for a profit.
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
            {onGuide ? "See two houses sold as is" : "Read the full offer guide"}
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
          <h2 className="mt-2 font-display text-display text-ink-600 text-balance">
            What to ask a cash buyer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-400">
            Take the time you need to read the offer. Don’t pay an upfront fee or sign under pressure.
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
