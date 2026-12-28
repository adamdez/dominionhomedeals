import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import Link from "next/link";
import { SmsDisclosure } from "@/components/consent/SmsDisclosure";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { SellerContactRow } from "@/components/sell/TextQuestion";
import { SITE } from "@/lib/constants";
import { getByCounty } from "@/lib/neighborhoods";

const url = SITE.url + "/neighborhoods";
const title = "Selling a house in Spokane County or Kootenai County";
const description =
  "Find your town for local property records and practical answers about selling with a tenant, an unfinished repair or a house full of belongings.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...sellerShare, title, description, url, type: "website" },
};

const counties = (
  [
    { name: "Spokane County", state: "Washington", anchor: "spokane" },
    { name: "Kootenai County", state: "Idaho", anchor: "kootenai" },
  ] as const
).map(({ name, ...rest }) => ({
  name,
  ...rest,
  places: getByCounty(name).sort((a, b) => a.name.localeCompare(b.name, "en")),
}));

export default function NeighborhoodsPage() {
  const pages = counties.flatMap(({ places }) =>
    places.map(({ name, state, slug }) => ({
      "@type": "WebPage",
      "@id": `${url}/${slug}#webpage`,
      url: `${url}/${slug}`,
      name: `Selling a house in ${name}, ${state}`,
    })),
  );
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE.url },
          { name: "Areas we serve", url },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": url + "#webpage",
            name: title,
            description,
            url,
            isPartOf: { "@id": SITE.url + "/#website" },
            about: { "@id": SITE.url + "/#business" },
            hasPart: pages,
          }),
        }}
      />
      <article className="local-page fieldbook">
        <div className="local-layout">
          <div>
            <Link href="/">← Dominion Homes</Link>
            <h1>Where’s the house?</h1>
            <p className="bookintro">
              We consider houses in Spokane County and Kootenai County. Choose your town for local information.
            </p>
            <nav
              aria-label="Choose a county"
              className="flex flex-wrap gap-x-6"
            >
              {counties.map((c) => (
                <a
                  className="inline-block py-3"
                  key={c.anchor}
                  href={"#" + c.anchor}
                >
                  {c.name} ↓
                </a>
              ))}
            </nav>
          </div>
          <aside>
            <h2>Don’t see your town?</h2>
            <p>Ask Logan about the nearest town. You can leave out the street address.</p>
            <SellerContactRow />
          </aside>
        </div>
        <div className="local-layout divided">
          {counties.map(({ name, state, anchor, places }) => (
            <section
              key={anchor}
              id={anchor}
              aria-labelledby={anchor + "-title"}
              className="scroll-mt-24"
            >
              <span className="label">{state}</span>
              <h2 id={anchor + "-title"}>{name}</h2>
              <ul className="!pl-0 !list-none">
                {places.map(({ name, slug }) => (
                  <li key={slug} className="!my-0 border-b border-stone-300">
                    <Link
                      className="block py-4 hover:bg-stone-100 !no-underline"
                      href={"/neighborhoods/" + slug}
                    >
                      <span className="block text-xl underline underline-offset-4">
                        {name} →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <a
                className="inline-block py-4"
                href={anchor === "spokane" ? "#kootenai" : "#spokane"}
              >
                {anchor === "spokane"
                  ? "Kootenai County ↓"
                  : "Spokane County ↑"}
              </a>
            </section>
          ))}
        </div>
        <div className="local-layout divided">
          <section>
            <h2>More about selling</h2>
            <nav
              className="grid justify-items-start gap-2"
              aria-label="Seller questions"
            >
              <Link className="py-2" href="/sell/as-is#walkthrough">
                Furniture and cleanup
              </Link>
              <Link className="py-2" href="/sell-house-probate-spokane">
                Selling during probate
              </Link>
              <Link className="py-2" href="/sell-rental-property-spokane">
                Selling with tenants
              </Link>
              <Link className="py-2" href="/sell-my-house-fast-coeur-d-alene">
                Moving dates in North Idaho
              </Link>
              <Link className="py-2" href="/#compare">
                Cash offer or listing
              </Link>
            </nav>
          </section>
          <section>
            <h2>Want to talk about your house?</h2>
            <p>
              Dominion may buy directly or another investor may take our place
              and pay us a fee. Ask Logan which option we’re considering for
              your house.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/#get-offer" className="btn-primary">
                Request a cash offer
              </Link>
              <a href="sms:5098225460">Text {SITE.phone}</a>
            </div>
            <SmsDisclosure className="!text-sm" />
          </section>
        </div>
      </article>
    </>
  );
}
