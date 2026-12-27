import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import Link from "next/link";
import { SmsDisclosure } from "@/components/consent/SmsDisclosure";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { areaQuestion } from "@/lib/area-resources";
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
              Choose a town or neighborhood to find the local records office and
              a question to ask a buyer.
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
            <h2>Outside city limits?</h2>
            <p>
              Tell Logan the nearest town in Spokane or Kootenai County. You can
              start with the road or a landmark and save the address for later.
            </p>
            <a className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4" href={"tel:+1" + SITE.phone.replace(/\D/g, "")}>
              Call Logan at {SITE.phone}
            </a>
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
                      <span className="mt-1 block text-base font-normal">
                        {areaQuestion(slug)[0]}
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
            <h2>What’s holding up the sale?</h2>
            <nav
              className="grid justify-items-start gap-2"
              aria-label="Seller questions"
            >
              <Link className="py-2" href="/sell/as-is#walkthrough">
                Decide what can stay in the house
              </Link>
              <Link className="py-2" href="/sell-house-probate-spokane">
                Check who can sign for a Spokane estate
              </Link>
              <Link className="py-2" href="/sell-rental-property-spokane">
                Plan a visit to an occupied rental
              </Link>
              <Link className="py-2" href="/sell-my-house-fast-coeur-d-alene">
                Check a North Idaho moving date
              </Link>
              <Link className="py-2" href="/#compare">
                Compare a written offer with listing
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
