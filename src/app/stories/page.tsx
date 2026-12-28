import { TextQuestion } from "@/components/sell/TextQuestion";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { SELLER_STORIES } from "@/lib/seller-stories";

const title = "Two Spokane County houses sold as is";
const description =
  "See the unfinished kitchens in two local houses. One owner sold with open walls. The other sold before the floor was finished.";
const url = SITE.url + "/stories";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    images: [
      {
        url: "/images/seller-home/kitchen-1080.webp",
        alt: "A Spokane kitchen before repairs",
      },
    ],
  },
};
const sales = [
  {
    id: "may",
    month: "May 2026 · Spokane",
    label: "The walls were still open",
    photo: "kitchen-1080.webp",
    alt: "Kitchen with missing cabinet doors in Spokane",
    fact: "The seller didn’t have to finish the walls or replace the cabinet doors. Another investor paid us a fee to take over the contract and bought the house. The paperwork listed the price and our fee separately.",
    link: "/cash-home-buyers-spokane",
    action: "How to compare cash offers",
  },
  {
    id: "october",
    month: "October 2026 · Spokane County",
    label: "The kitchen floor was unfinished",
    photo: "second-house.jpg",
    alt: "An unfinished kitchen floor in Logan’s October walkthrough",
    fact: "We bought the house on October 15. This photo comes from Logan’s walkthrough eight days later. By then, the floor was ours to finish.",
    link: "/sell/as-is#walkthrough",
    action: "What can I leave behind?",
  },
];
export default function Stories() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url,
    name: title,
    description,
    publisher: { "@id": SITE.url + "/#business" },
    isPartOf: { "@id": SITE.url + "/#website" },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: sales.map((sale, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: url + "#" + sale.id,
        name: sale.label,
      })),
    },
  };
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE.url },
          { name: "Two local sales", url },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <article className="local-page fieldbook">
        <div className="local-layout !pb-5">
          <div>
            <span className="label">Local sales</span>
            <h1>{title}</h1>
          </div>
          <div>
            <p>
              If you’re halfway through a remodel, Logan can look at the house as it sits today.
            </p>
            <a
              className="btn-primary"
              href={"tel:+1" + SITE.phone.replace(/\D/g, "")}
            >
              Call Logan at {SITE.phone}
            </a>
            <div className="mt-2"><TextQuestion /></div>
          </div>
        </div>
        {sales.map((sale, i) => (
          <section id={sale.id} key={sale.id} className="local-layout divided scroll-mt-24">
            <Image
              width={640}
              height={394}
              priority={i === 0}
              sizes="(max-width:740px) 90vw, 560px"
              className="w-full aspect-[1.63] object-cover mb-5"
              src={"/images/seller-home/" + sale.photo}
              alt={sale.alt}
            />
            <div>
              <span className="label">{sale.month}</span>
              <h2>{sale.label}</h2>
              <p>{sale.fact}</p>
              {sale.id === "may" && (
                <details>
                  <summary>What happens to the price and cleanup if the buyer changes?</summary>
                  <p>
                    The written agreement spells out the price and who handles cleanup.
                    Logan can show you those terms and explain what a change of buyer could mean for your closing date.
                  </p>
                </details>
              )}
              <Link href={sale.link}>{sale.action} →</Link>
            </div>
          </section>
        ))}
        <div className="local-layout divided">
          <div>
            <h2>What about your house?</h2>
            <p>
              Logan can explain how unfinished work affects the offer and what you can leave behind.
            </p>
            <div className="flex flex-wrap items-center gap-x-6">
              <Link className="inline-flex min-h-[44px] items-center" href="/#get-offer">Request a call about an offer</Link>
              <TextQuestion />
            </div>
          </div>
          <aside>
            <h2>Other situations</h2>
            <p>These are educational examples. They aren’t past sales.</p>
            {SELLER_STORIES.map((story) => (
              <p key={story.slug}>
                <Link href={"/stories/" + story.slug}>{story.title} →</Link>
              </p>
            ))}
          </aside>
        </div>
      </article>
    </>
  );
}
