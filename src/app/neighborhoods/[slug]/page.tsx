import { sellerShare } from "@/lib/seller-share";
import {
  areaQuestion,
  areaDescriptions,
  areaGuide,
  resources,
  tips,
  extra,
} from "@/lib/area-resources";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FaqJsonLd } from "@/components/seo/FaqJsonLd";

import { SITE } from "@/lib/constants";
import {
  NEIGHBORHOODS,
  getNeighborhood,
  getAllSlugs,
} from "@/lib/neighborhoods";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getNeighborhood(slug);

  if (!data) {
    return {};
  }

  const description = areaDescriptions[slug] ?? areaQuestion(slug)[1];
  return {
    title: `Sell a House As Is in ${data.name}, ${data.state}`,
    description,
    alternates: {
      canonical: `https://www.dominionhomedeals.com/neighborhoods/${slug}`,
    },
    openGraph: {
      ...sellerShare,
      title: `Sell a House As Is in ${data.name}, ${data.state}`,
      description,
      url: `https://www.dominionhomedeals.com/neighborhoods/${slug}`,
      type: "website",
    },
  };
}

export default async function NeighborhoodPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getNeighborhood(slug);

  if (!data) {
    notFound();
  }

  const [question, answer] = areaQuestion(slug);
  const pageUrl = `${SITE.url}/neighborhoods/${slug}`;
  const guide = areaGuide(slug);
  const faqs = [{ q: question, a: answer }];
  const checks: Record<string, [string, string, string]> = {
    "post-falls": [
      "Post Falls lists permit status through its building office. If electrical or plumbing work is still open, ask whether the buyer needs a final inspection before you can hand over the keys.",
      "Post Falls Building Division",
      "https://www.postfalls.gov/175/Building",
    ],
    "spokane-valley": [
      "An extra bedroom where the car used to park? Try Permit Search at the Spokane Valley Permit Center. Keep any paperwork with the garage photos and ask whether the buyer counted that room as finished space.",
      "Spokane Valley Permit Center",
      "https://www.spokanevalleywa.gov/180/Permit-Center",
    ],
    "coeur-d-alene": [
      "For an addition inside the city, search permits by address. Put only the house number in the first field and select the street separately. Keep a copy to compare with the rooms a buyer counted.",
      "Coeur d’Alene permit search",
      "https://building.cdaid.org/Permit/Search.aspx",
    ],
  };
  const resource = resources[slug];
  const check =
    checks[slug] ||
    (["south-hill", "north-spokane", "downtown-spokane"].includes(slug)
      ? [
          "Inside Spokane city limits, the city map shows up to three years of permit activity. Look up the address and keep older project paperwork separately.",
          "Spokane permit activity map",
          "https://my.spokanecity.org/opendata/gis/permits/",
        ]
      : resource?.slice(1));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                "@id": `${pageUrl}#service`,
                name: `As-is house purchases in ${data.name}, ${data.state}`,
                description: `As-is house purchase option for ${data.name}, ${data.county}.`,
                provider: { "@id": `${SITE.url}/#business` },
                url: pageUrl,
                areaServed: {
                  "@type": "Place",
                  name: data.name,
                  containedInPlace: {
                    "@type": "State",
                    name: data.state === "WA" ? "Washington" : "Idaho",
                  },
                },
                serviceType: "As-is investor offer review",
              },
              {
                "@type": "WebPage",
                "@id": `${pageUrl}#webpage`,
                url: pageUrl,
                name: `Selling a house in ${data.name}, ${data.state}`,
                description: areaDescriptions[slug] ?? answer,
                citation: check?.[2],
                dateModified: "2026-12-27",
                inLanguage: "en-US",
                isAccessibleForFree: true,
                isPartOf: { "@id": `${SITE.url}/#website` },
                about: { "@id": `${pageUrl}#service` },
                publisher: { "@id": `${SITE.url}/#business` },
              },
            ],
          }),
        }}
      />

      <FaqJsonLd faqs={faqs} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.dominionhomedeals.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Areas We Serve",
                item: "https://www.dominionhomedeals.com/neighborhoods",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: data.name,
                item: `https://www.dominionhomedeals.com/neighborhoods/${slug}`,
              },
            ],
          }),
        }}
      />

      <article className="local-page">
        <div className="local-layout">
          <div>
            <Link href="/neighborhoods" className="label">
              ← All areas
            </Link>
            <h1>Selling a house in {data.name}</h1>
            <p className="label">
              {data.county} · {data.state}
            </p>
            <h2>{question}</h2>
            <p>{answer}</p>
            {slug !== "post-falls" && (
              <p>
                Dominion may buy the house or another investor may take our
                place and pay us a fee. You may not know the final buyer when
                you sign.
              </p>
            )}
            {slug === "post-falls" ? (
              <p>
                <a href="#buyer-change">Check your move date and payment ↓</a>
              </p>
            ) : (
              <p>
                <Link href={guide.href}>{guide.label} →</Link>
              </p>
            )}
            <div className="flex items-center gap-5 flex-wrap">
              <Link className="btn-primary" href="/#get-offer">
                Request a cash offer
              </Link>
              <Link href="/#compare">
                Questions to ask before listing or taking an offer
              </Link>
            </div>
            <p>
              <a className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4" href={"tel:+1" + SITE.phone.replace(/\D/g, "")}>
                Call Logan at {SITE.phone}
              </a>{" "}
              without giving an address.
            </p>
          </div>
          <aside
            id={slug === "post-falls" ? "buyer-change" : undefined}
            className="scroll-mt-28"
          >
            <h2>{tips[slug] || resource[0]}</h2>
            {slug === "post-falls" && (
              <>
                <p>
                  <strong>Who has the money?</strong> Ask for proof of funds
                  from the buyer expected to close. If the buyer changes ask for
                  fresh proof and check who can still cancel or move the date.
                </p>
                <p>
                  <strong>When could you use it?</strong> Give the closing
                  company the day you need the money and the day you can hand
                  over the keys. Ask what still needs to happen for both dates
                  to work.
                </p>
                <p>
                  <strong>What if the buyer changes?</strong> Ask who pays any
                  fee. Confirm in writing whether the new buyer accepts the same
                  cleanup terms and key handoff date.
                </p>
                <Link href="/cash-home-buyers-spokane#written-terms">
                  What to put in writing about cleanup and fees →
                </Link>
              </>
            )}
            {extra[slug] && <p>{extra[slug]}</p>}
            {check &&
              (slug === "post-falls" ? (
                <details className="mt-5 border-t border-stone-300">
                  <summary className="cursor-pointer py-3 font-semibold">
                    Have an open permit?
                  </summary>
                  <p>{check[0]}</p>
                  <a href={check[2]}>{check[1]} ↗</a>
                </details>
              ) : (
                <>
                  <p>{check[0]}</p>
                  <p>
                    <a href={check[2]}>{check[1]} ↗</a>
                  </p>
                </>
              ))}
            <p>
              {slug === "spokane-valley" ? (
                <Link href="/sell/as-is#walkthrough">
                  Make a room by room list before the family visits →
                </Link>
              ) : slug === "coeur-d-alene" ? (
                "If a mover can only come after closing, ask the buyer when access ends and who can let the crew in. Write that down before you book."
              ) : slug === "post-falls" ? (
                "Moving Monday after a Friday closing? Ask whether the buyer agrees to that weekend in the house. Check both dates in writing before reserving the truck."
              ) : (
                "Match the parcel to the offer."
              )}
            </p>
            <a
              href={
                data.state === "ID"
                  ? "https://www.kcgov.us/176/Assessor"
                  : "https://cp.spokanecounty.gov/SCOUT/propertyinformation/Default.aspx"
              }
            >
              {data.county} property records ↗
            </a>
          </aside>
        </div>
        <div className="local-layout divided">
          <div>
            {slug === "post-falls" && (
              <>
                <h2>What have we closed nearby?</h2>
                <p>
                  Both <Link href="/#story">sales shown here</Link> were in
                  Spokane County. We don’t have a Post Falls closing to show you
                  here. Ask Logan which local sales he used to price your house.
                </p>
              </>
            )}
            <h2>Other places nearby</h2>
            <p>
              {data.nearbyAreas
                .filter((s) => NEIGHBORHOODS[s])
                .map((s) => (
                  <Link
                    className="inline-block mr-5 py-2"
                    key={s}
                    href={"/neighborhoods/" + s}
                  >
                    {NEIGHBORHOODS[s].name}
                  </Link>
                ))}
            </p>
          </div>
          <div>
            <h2>Compare your options</h2>
            <p>
              {slug === "post-falls" ? (
                <Link className="inline-block py-2" href={guide.href}>
                  {guide.label}
                </Link>
              ) : (
                <Link className="inline-block py-2" href="/#story">
                  See who bought two Spokane homes →
                </Link>
              )}
              <br />
              <Link className="inline-block py-2" href="/about">
                Meet Logan and Adam
              </Link>
              <br />
              <Link href="/how-we-calculate-cash-offers-spokane-cda">
                How we estimate a price
              </Link>
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
