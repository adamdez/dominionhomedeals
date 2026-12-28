import Link from "next/link";
import Image from "next/image";
import { FooterPhone } from "@/components/layout/PathAwareContact";
import { SITE } from "@/lib/constants";
import { getByCounty } from "@/lib/neighborhoods";

export function Footer({ variant = "default" }: { variant?: "default" | "options" }) {
  const isSellerOptions = variant === "options";
  const year = 2026;
  const topNeighborhoods = getByCounty("Spokane County").slice(0, 8);
  const promises = [
    { label: "Selling quickly in Spokane", href: "/sell-my-house-fast-spokane" },
    { label: "Comparing Spokane cash buyers", href: "/cash-home-buyers-spokane" },
    { label: "Houses we buy in Spokane", href: "/we-buy-houses-spokane" },
    { label: "Selling in Coeur d’Alene", href: "/sell-my-house-fast-coeur-d-alene" },
    { label: "How we price a cash offer", href: "/how-we-calculate-cash-offers-spokane-cda" },
    { label: "Selling a house in probate", href: "/sell-house-probate-spokane" },
    { label: "Unpaid property taxes", href: "/sell-house-with-back-taxes-spokane" },
    { label: "Selling a rental", href: "/sell-rental-property-spokane" },
  ] as const;
  const sellerGuides = isSellerOptions
    ? [
        { label: "Compare ways to sell", href: "#compare" },
        { label: "Questions before you sell", href: "/sell/guide" },
        { label: "Selling as is", href: "/sell/as-is" },
        { label: "An inherited house", href: "/sell/inherited" },
        { label: "Selling a rental", href: "/sell/landlord" },
        { label: "How we price a cash offer", href: "/how-we-calculate-cash-offers-spokane-cda" },
      ]
    : promises;

  return (
    <footer className="border-t border-stone-200 bg-ink-600 text-stone-300">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <Image src="/images/logo-mark.webp" alt="Dominion Homes logo" width={32} height={32} quality={80} />
              <span className="font-display text-lg text-stone-100">Dominion Homes</span>
            </div>
            <p className="text-sm leading-relaxed text-stone-400">
              {isSellerOptions
                ? "We buy houses in Spokane County and North Idaho. You can call Logan before you decide whether to sell."
                : "We buy houses in Spokane County and Kootenai County."}
            </p>
            <FooterPhone />
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-stone-400">Company</h3>
            <ul className="space-y-2">
              {[
                isSellerOptions
                  ? { label: "Request a call", href: "#get-options" }
                  : { label: "Request a call about an offer", href: "/#get-offer" },
                { label: "How It Works", href: "/how-we-work" },
                { label: "Seller Guide", href: "/sell/guide" },
                { label: "Local sales", href: "/stories" },
                { label: "About Us", href: "/about" },
                { label: "Areas We Serve", href: "/neighborhoods" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms & Conditions", href: "/terms" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-stone-400 transition-colors hover:text-amber-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-stone-400">Areas We Serve</h3>
            <ul className="space-y-2">
              {topNeighborhoods.map((neighborhood) => (
                <li key={neighborhood.slug}>
                  <Link
                    href={`/neighborhoods/${neighborhood.slug}`}
                    className="text-sm text-stone-400 transition-colors hover:text-amber-400"
                  >
                    {neighborhood.name}, {neighborhood.state}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-stone-400">Seller Guides</h3>
            <ul className="space-y-2 text-sm text-stone-400">
              {sellerGuides.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-stone-400 transition-colors hover:text-amber-400">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-500/20">
        <div className="mx-auto max-w-6xl px-5 py-5 sm:px-6 lg:px-8">
          <div className="space-y-2 text-sm leading-relaxed text-stone-300">
            <p>
              &copy; {year} {SITE.legalName}. All rights reserved.
              {" · "}
              <Link href="/privacy" className="underline transition-colors hover:text-stone-300">
                Privacy Policy
              </Link>
              {" · "}
              <Link href="/terms" className="underline transition-colors hover:text-stone-300">
                Terms &amp; Conditions
              </Link>
            </p>
            <p>
              Dominion Homes, operated by Dominion Group LLC, is a real estate investment company. We are principals - not licensed real estate
              agents or brokers. We may buy directly or another investor may pay us a fee to take over the contract. We are not affiliated with any government agency. This is
              not a solicitation for listings.
            </p>
            {SITE.trust.bbbAccredited ? (
              <p>
                Dominion Homes is a BBB Accredited Business. Accreditation approved August 19, 2026. {" "}
                <a
                  href={SITE.profiles.bbbBusiness}
                  target="_blank"
                  rel="noreferrer"
                  className="underline transition-colors hover:text-stone-300"
                >
                  View our BBB Business Profile
                </a>
                .
              </p>
            ) : null}
            <p>
              Serving Spokane County, WA and Kootenai County, ID. Title services provided by{" "}
              <a
                href="https://wfgtitle.com/eastern-washington/"
                target="_blank"
                rel="noreferrer"
                className="underline transition-colors hover:text-stone-300"
              >
                WFG National Title Insurance Company, Eastern WA
              </a>{" "}
              and{" "}
              <a
                href="https://www.northidahotitle.com/"
                target="_blank"
                rel="noreferrer"
                className="underline transition-colors hover:text-stone-300"
              >
                North Idaho Title
              </a>
              . Office: {SITE.address.street}, {SITE.address.city}, {SITE.address.state} {SITE.address.zip}. Mailing: {SITE.mailingAddress.street}, {SITE.mailingAddress.city}, {SITE.mailingAddress.state} {SITE.mailingAddress.zip}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
