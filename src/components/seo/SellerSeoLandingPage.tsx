import { TaxReview } from "@/components/sell/SellerVoices";
import Link from "next/link";
import Image from "next/image";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import type { SellerSeoPage } from "@/lib/seller-seo-pages";
import {
  getSellerSeoServiceAreas,
  getSellerSeoUpdateScope,
  getSellerSeoUrl,
  SELLER_SEO_LAST_UPDATED,
} from "@/lib/seller-seo-pages";
import { SITE } from "@/lib/constants";

function StructuredData({ page }: { page: SellerSeoPage }) {
  const pageUrl = getSellerSeoUrl(page.slug);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: page.title,
    description: page.description,
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: getSellerSeoServiceAreas(page),
    serviceType: "As-is investor offer review",
    url: pageUrl,
    audience: {
      "@type": "Audience",
      audienceType: getSellerSeoUpdateScope(page),
    },
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: page.metaTitle,
    description: page.description,
    dateModified: SELLER_SEO_LAST_UPDATED,
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${pageUrl}#service` },
    citation: page.source.href,
    publisher: { "@id": `${SITE.url}/#business` },
    mainEntity: { "@id": `${pageUrl}#service` },
  };

  const relatedGuidesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Related guides for ${page.title}`,
    itemListElement: page.related.map((link, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: link.label,
      url: new URL(link.href, SITE.url).toString(),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(relatedGuidesSchema),
        }}
      />
    </>
  );
}

function WrittenTerms() {
  return (
    <section
      className="local-layout divided scroll-mt-28"
      id="written-terms"
      aria-labelledby="terms-heading"
    >
      <div>
        <span className="label">Compare two offers</span>
        <h2 id="terms-heading">Who empties the garage?</h2>
        <p>
          One buyer agrees to take the garage as it sits. The other expects it
          empty when you hand over the keys. Both might call that an as-is sale.
        </p>
        <p>
          Say you want the tools but the freezer and workbench can stay. Ask
          each buyer to name those items in the offer and say who moves them.
          Include the shed if it needs clearing too.
        </p>
        <Link href="/sell/as-is#walkthrough">Make a list for each room →</Link>
      </div>
      <aside>
        <h2>Ask for it in writing</h2>
        <Link href="/sell/compare-offers">Print the two-offer worksheet →</Link>
        <p>
          <strong>Cleanup.</strong> Who hires the hauler and pays for disposal?
          When do you need to pick up the tools?
        </p>
        <p>
          <strong>Fees.</strong> If another investor takes over the purchase ask
          who pays Dominion. Have the closing company identify each charge you
          would be responsible for.
        </p>
        <p>
          <strong>A change of buyer.</strong> Ask whether the cleanup agreement
          and key handoff date still apply if the buyer changes.
        </p>
      </aside>
    </section>
  );
}

const questionLinks: Record<string, { href: string; label: string }> = {
  "sell-my-house-fast-spokane": {
    label: "Are you waiting on estate paperwork?",
    href: "/sell-house-probate-spokane",
  },
  "cash-home-buyers-spokane": {
    label: "Who covers cleanup and fees? ↓",
    href: "#written-terms",
  },
  "sell-house-probate-spokane": {
    label: "Can you handle an inherited house from out of town?",
    href: "/sell/inherited",
  },
  "we-buy-houses-spokane": {
    label: "What happened to the unfinished kitchen?",
    href: "/sell/as-is#unfinished",
  },
  "sell-my-house-fast-coeur-d-alene": {
    label: "What can you check from outside Coeur d’Alene?",
    href: "/neighborhoods/coeur-d-alene",
  },
  "sell-rental-property-spokane": {
    label: "What could affect your closing date?",
    href: "/sell-my-house-fast-spokane",
  },
  "sell-house-with-back-taxes-spokane": {
    label: "Does the property belong to an estate?",
    href: "/sell-house-probate-spokane",
  },
};

export function SellerSeoLandingPage({ page }: { page: SellerSeoPage }) {
  const question = questionLinks[page.slug];
  return (
    <>
      <StructuredData page={page} />
      <FaqJsonLd faqs={page.faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE.url },
          { name: "Selling as is", url: SITE.url + "/sell/as-is" },
          { name: page.title, url: getSellerSeoUrl(page.slug) },
        ]}
      />
      <article className="local-page fieldbook">
        <div className="local-layout">
          <div>
            <Link href="/sell/as-is">← Selling as is</Link>
            <h1>{page.h1}</h1>
            <p className="bookintro">{page.intro}</p>
            <p>{page.directAnswer}</p>
            <p className="border-l-2 border-forest-500 pl-4">
              Dominion may buy your house or another investor may take our place
              and pay us a fee. You may not know the final buyer when you sign.
            </p>
            <div className="flex flex-wrap gap-5 items-center">
              <Link className="btn-primary" href="/#get-offer">
                Request a cash offer
              </Link>
              <a className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4" href={"tel:+1" + SITE.phone.replace(/\D/g, "")}>
                Call Logan at {SITE.phone}
              </a>
            </div>
            <p className="guide-note">
              You can call with a question before sharing your address.
            </p>
          </div>
          <aside>
            <h2>{page.eyebrow}</h2>
            <p>{page.proofAngle}</p>
            <p>
              <a href={page.source.href}>{page.source.label} ↗</a>
            </p>
            {question && (
              <p>
                <Link href={question.href}>{question.label}</Link>
              </p>
            )}
            <Link href="/#story">See how two Spokane sales worked →</Link>
            <div className="person">
              <Image
                unoptimized
                src="/images/seller-home/logan.webp"
                alt="Logan Anyan"
                width={66}
                height={66}
                className="shrink-0"
              />
              <span>
                <Link href="/about">Logan Anyan</Link> usually returns calls
                Monday through Saturday from 7 am to 8 pm Pacific. Sundays are
                limited.
              </span>
            </div>
          </aside>
        </div>
        {page.slug === "cash-home-buyers-spokane" && <WrittenTerms />}
        {page.slug === "sell-house-with-back-taxes-spokane" && <TaxReview />}
        <div className="local-layout divided">
          <section>
            <h2>{page.stepsTitle}</h2>
            {page.steps.map((step, i) => (
              <div key={step.title}>
                <h3>
                  {i + 1}. {step.title}
                </h3>
                <p>{step.body}</p>
              </div>
            ))}
            <Link href="/#compare">
              Questions to ask before listing or taking an offer →
            </Link>
          </section>
          <section className="mt-10 md:mt-0">
            <h2>Questions sellers ask</h2>
            {page.faqs.map((q) => (
              <details key={q.q}>
                <summary>{q.q}</summary>
                <p>{q.a}</p>
              </details>
            ))}
            <p>
              <a href={"tel:+1" + SITE.phone.replace(/\D/g, "")}>
                Ask Logan at {SITE.phone}
              </a>
              {" or "}
              <Link href="/#get-offer">request a call</Link>.
            </p>
          </section>
        </div>
        <section className="mx-auto w-[90%] max-w-[1170px] border-t border-stone-300 py-10">
          <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
            <h2>Related guides</h2>
            <div className="grid gap-x-6 sm:grid-cols-2">
              {page.related.map((l) => (
                <Link
                  className="border-b border-stone-200 py-3 text-lg font-semibold text-forest-700 underline underline-offset-4"
                  key={l.href}
                  href={l.href}
                >
                  {l.label} →
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
