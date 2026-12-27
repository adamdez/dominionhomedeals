import type { Metadata } from "next";
import Link from "next/link";
import { HouseList } from "@/components/seller-home/HouseList";
import "@/components/seller-home/worksheet.css";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";

import Image from "next/image";
import { SITE } from "@/lib/constants";

const title = "Sell Your House As Is in Spokane, WA";
const description =
  "See a Spokane kitchen that sold with the walls open. Ask Logan for a cash offer before paying for repairs. Make a private list of what you want to leave.";
const url = SITE.url + "/sell/as-is";
const kitchen = "/images/seller-home/kitchen-1080.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    images: [
      {
        url: kitchen,
        width: 1080,
        height: 1440,
        alt: "A Spokane kitchen before repairs in the May sale",
      },
    ],
  },
};

const HOW_TO_STEPS = [
  {
    name: "Walk through one room at a time",
    text: "Mark what goes with you and what you’d like to leave. Set family keepsakes aside before asking anyone to clear the room.",
  },
  {
    name: "Ask for two prices",
    text: "Compare a price with everything left in place and another with the rooms empty. Ask what the buyer has allowed for hauling.",
  },
  {
    name: "Ask about special items",
    text: "Ask whether the buyer will take an old freezer or a piano. Confirm who would arrange pickup and pay for removal.",
  },
  {
    name: "Put the cleanup in writing",
    text: "Name the rooms and outbuildings the buyer will clear. Check when your belongings need to be out and who will return the keys.",
  },
] as const;

const FAQS = [
  {
    q: "What does selling as is mean in Spokane?",
    a: "You’re offering the house in its current condition. A buyer can still look at the work it needs and factor that into the price. Ask about any inspection or repair conditions before signing.",
  },
  {
    q: "Can I leave furniture or a full garage?",
    a: "You can ask. Check the written offer for what stays and who pays to remove it. Don’t count the cleanup twice if the buyer has already allowed for it in the price.",
  },
  {
    q: "Can I list the house without repairing it?",
    a: "Yes. Ask a local agent about showing the house in its current condition. Find out which repairs a buyer may still request.",
  },
  {
    q: "How quickly can I get paid?",
    a: "The date depends on funding and title work. Ask the closing company when the money would be available. Confirm separately when the buyer expects the keys.",
  },
  {
    q: "Who buys a house sold as is?",
    a: "Dominion may buy it or another investor may take our place and pay us a fee. You may not know the final buyer when you sign.",
  },
] as const;

const INTERNAL_LINKS = [
  { href: "/sell-my-house-fast-spokane", label: "Moving dates" },
  { href: "/cash-home-buyers-spokane", label: "Compare buyers" },
  { href: "/we-buy-houses-spokane", label: "Houses we consider" },
  { href: "/sell/inherited", label: "Inherited house in Spokane" },
  { href: "/sell-house-probate-spokane", label: "Who can sign for an estate?" },
  { href: "/sell-rental-property-spokane", label: "Selling with tenants" },
  { href: "/sell/guide", label: "Seller guide" },
  { href: "/neighborhoods/spokane-valley", label: "Spokane Valley" },
  { href: "/neighborhoods/north-spokane", label: "North Spokane" },
  { href: "/neighborhoods/south-hill", label: "South Hill" },
] as const;

function StructuredData() {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to agree on cleanup before selling a Spokane house as is",
    image: SITE.url + kitchen,
    url: url + "#cleanup",
    description:
      "Decide which belongings go with you and who will remove the rest.",
    step: HOW_TO_STEPS.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
    />
  );
}

export default function SellAsIsPage() {
  const phoneClean = SITE.phone.replace(/\D/g, "");

  return (
    <>
      <StructuredData />
      <FaqJsonLd faqs={FAQS} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE.url },
          { name: "Sell Your House", url: `${SITE.url}/sell` },
          { name: "Sell As-Is", url: `${SITE.url}/sell/as-is` },
        ]}
      />

      <article className="local-page fieldbook">
        <div className="local-layout">
          <div>
            <Link href="/sell">← Selling your house</Link>
            <h1>Sell your house as is in Spokane</h1>
            <p className="bookintro">
              You can ask Logan for a cash offer with the kitchen torn apart and
              the garage still full.
            </p>
            <p>
              Tell him what needs work and what you’d like to leave. Ask whether
              the price already includes cleanup before you pay someone to haul
              things away.
            </p>
            <p className="border-l-2 border-forest-500 pl-4">
              Dominion may buy your house or another investor may take our place
              and pay us a fee. You may not know the final buyer when you sign.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/#get-offer" className="btn-primary">
                Request a cash offer
              </Link>
              <a className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4" href={`tel:+1${phoneClean}`}>Call Logan at {SITE.phone}</a>
            </div>
            <p>
              <a href="#walkthrough">Make a private list of what can stay ↓</a>
            </p>
          </div>
          <figure>
            <Image
              unoptimized
              priority
              className="aspect-[4/3] w-full rounded object-cover"
              alt="The unfinished kitchen of a Spokane house with the wall studs exposed"
              src={kitchen}
              width={1080}
              height={1440}
            />
            <figcaption className="mt-3 text-base text-forest-700">
              Spokane · May 2026 ·{" "}
              <a href="#unfinished">Who bought this house?</a>
            </figcaption>
          </figure>
        </div>
        <div className="local-layout divided" id="unfinished">
          <section>
            <span className="label">Inside the May sale</span>
            <h2>What if the walls are still open?</h2>
            <p>
              Cabinet doors were missing in this Spokane kitchen. Another
              room was down to the studs. We agreed on a price with both
              rooms unfinished. Another investor bought the house and paid
              us a separate fee.
            </p>
            <p>
              “What would you pay if I stopped work today?” Ask that before
              you order cabinets or hire someone to hang drywall. Get any
              repairs the buyer still expects from you in writing.
            </p>
            <Link href="/#story">See how both Spokane sales worked →</Link>
            <h2 className="pt-6">Could I list it this way?</h2>
            <p>
              Ask a local agent how they’d show the house as it sits. What work
              might a buyer or lender ask for? What if a buyer asks for a credit
              instead? Check who would pay and whether you could still move on
              time.
            </p>
            <Link href="/#compare">
              Questions to ask before listing or taking an offer →
            </Link>
          </section>
          <div id="walkthrough" className="scroll-mt-24">
            <HouseList
              action={<Link href="/#get-offer">Ask about cleanup →</Link>}
            />
          </div>
        </div>
        <div className="local-layout divided" id="cleanup">
          <section>
            <h2>Who clears the house?</h2>
            {HOW_TO_STEPS.map((step, index) => (
              <div key={step.name}>
                <h3>
                  {index + 1}. {step.name}
                </h3>
                <p>{step.text}</p>
              </div>
            ))}
            <Link href="/cash-home-buyers-spokane#written-terms">
              Compare two offers for a full garage →
            </Link>
          </section>
          <section>
            <h2>What sellers ask before a visit</h2>
            {FAQS.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
            <h2 className="pt-6">Checking a repair estimate</h2>
            <p>
              Ask the buyer to show you a sale with similar repairs left to do.
              A newly remodeled kitchen can make a poor comparison. Try{" "}
              <a href="https://cp.spokanecounty.gov/SCOUT/propertyinformation/SalesSearch.aspx">
                Spokane County’s sales search
              </a>{" "}
              for nearby sales. For recent projects inside Spokane city limits
              check the{" "}
              <a href="https://my.spokanecity.org/opendata/gis/permits/">
                city permit map
              </a>
              .
            </p>
            <Link href="/how-we-calculate-cash-offers-spokane-cda">
              How we work out an offer →
            </Link>
          </section>
        </div>
        <div className="local-layout divided">
          <aside>
            <div className="person">
              <Image
                unoptimized
                alt="Logan Anyan"
                src="/images/seller-home/logan.webp"
                width={76}
                height={76}
                className="shrink-0"
              />
              <h2>Ask Logan before you spend anything</h2>
            </div>
            <p>
              You can call with a question before sharing your address. Logan
              usually returns calls Monday through Saturday from 7 am to 8 pm
              Pacific. Sundays are limited.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a href={`tel:+1${phoneClean}`}>Call {SITE.phone}</a>
              <Link href="/#get-offer">Request a call</Link>
            </div>
            <p>
              <Link href="/about">Meet Logan and Adam →</Link>
            </p>
          </aside>
          <section>
            <h2>What else affects the sale?</h2>
            <div className="grid gap-x-6 sm:grid-cols-2">
              {INTERNAL_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border-b border-stone-200 py-3 text-lg"
                >
                  {link.label} →
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
