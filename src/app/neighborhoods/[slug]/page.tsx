import { SellerContactRow } from "@/components/sell/TextQuestion";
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

      <article className="local-page fieldbook area-sale">
        <div className="local-layout">
          <div>
            <Link href="/neighborhoods" className="label">
              ← All areas · {data.county} · {data.state}
            </Link>
            <h1>Sell your house as is in {data.name}</h1>
            <p className="bookintro">
              Ask Logan for a cash offer before you repair or empty the house.
            </p>
            <SellerContactRow />
            <Link
              className="inline-flex min-h-[44px] items-center"
              href="/#get-offer"
            >
              Request a call about an offer →
            </Link>
            <p className="buyer-note">
              We may buy your house or another investor may pay us a fee to take
              our place. You may not know the final buyer when you sign.
            </p>
          </div>
          <aside
            id={slug === "post-falls" ? "buyer-change" : undefined}
            className="scroll-mt-28"
          >
            <h2>{question}</h2>
            <p>{answer}</p>
            <Link href={guide.href}>{guide.label} →</Link>
            <details className="area-records">
              <summary>{data.name} records and resources</summary>
              <h3>{tips[slug] || resource[0]}</h3>
              {slug === "post-falls" && (
                <p>
                  The closing office can confirm when you’ll get paid. Staying
                  after closing takes the buyer’s agreement.
                </p>
              )}
              {extra[slug] && <p>{extra[slug]}</p>}
              {check && (
                <>
                  <p>{check[0]}</p>
                  <a href={check[2]}>{check[1]} ↗</a>
                </>
              )}
              {slug === "spokane-valley" && (
                <p>
                  <Link href="/sell/as-is#walkthrough">
                    What can stay in the garage?
                  </Link>
                </p>
              )}
              <a
                className="block mt-4"
                href={
                  data.state === "ID"
                    ? "https://www.kcgov.us/176/Assessor"
                    : "https://cp.spokanecounty.gov/SCOUT/propertyinformation/Default.aspx"
                }
              >
                {data.county} property records ↗
              </a>
            </details>
          </aside>
        </div>
        <div className="local-layout divided">
          <div>
            {slug === "post-falls" && (
              <>
                <h2>What have we closed nearby?</h2>
                <p>
                  Both <Link href="/#story">featured sales</Link> were in
                  Spokane County. We don’t have a Post Falls closing to show
                  here.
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
              <Link className="inline-block py-2" href="/#compare">
                Compare selling directly with listing
              </Link>
              <br />
              {slug !== "post-falls" && (
                <>
                  <Link className="inline-block py-2" href="/#story">
                    Two Spokane sales
                  </Link>
                  <br />
                </>
              )}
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
