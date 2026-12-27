import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { SELLER_STORIES } from "@/lib/seller-stories";

const title = "Who bought these two Spokane County houses?";
const description =
  "See a Spokane house where another investor took our place and a second house that Dominion bought directly. Learn what to ask about your own offer.";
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
    label: "An investor took our place",
    photo: "kitchen-1080.webp",
    alt: "Kitchen with missing cabinet doors in Spokane",
    fact: "The owner could agree on a price with the walls open and cabinet doors missing. Another investor took over our agreement and paid us a fee. The paperwork showed the purchase price and that fee separately.",
    question:
      "If the buyer changes, will the price and the cleanup agreement stay the same?",
    link: "/cash-home-buyers-spokane",
    action: "Check a cash buyer’s terms",
  },
  {
    id: "october",
    month: "October 2026 · Spokane County",
    label: "Dominion bought the house",
    photo: "second-house.jpg",
    alt: "An unfinished kitchen floor in Logan’s October walkthrough",
    fact: "The deed recorded in the name of Dominion Group LLC on October 15. Logan filmed this kitchen eight days later. The unfinished floor was now our responsibility.",
    question:
      "Which repairs did you already count in my offer? What could still change it?",
    link: "/sell/as-is",
    action: "Decide what to leave as it is",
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
            <span className="label">Two local sales</span>
            <h1>{title}</h1>
          </div>
          <div>
            <p>
              We bought one house. On the other, an investor paid us to take our
              place. Here’s how to ask which kind of offer you’re looking at.
            </p>
            <a
              className="btn-primary"
              href={"tel:+1" + SITE.phone.replace(/\D/g, "")}
            >
              Call Logan at {SITE.phone}
            </a>
          </div>
        </div>
        {sales.map((sale, i) => (
          <section id={sale.id} key={sale.id} className="local-layout divided">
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
              <p className="border-l-2 border-forest-500 pl-4">
                <strong>Ask your buyer</strong>
                <br />
                {sale.question}
              </p>
              <Link href={sale.link}>{sale.action} →</Link>
            </div>
          </section>
        ))}
        <div className="local-layout divided">
          <div>
            <h2>What about your house?</h2>
            <p>
              Tell us what you want to leave behind or which date matters. We
              can start with a call.
            </p>
            <Link href="/#get-offer">Ask Logan to call</Link>
          </div>
          <aside>
            <h2>Other situations</h2>
            <p>These are educational examples to help you plan.</p>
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
