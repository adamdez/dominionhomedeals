import { SellerContactRow } from "@/components/sell/TextQuestion";
import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { SITE } from "@/lib/constants";
import { getSellerStory, SELLER_STORIES } from "@/lib/seller-stories";

type StoryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SELLER_STORIES.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getSellerStory(slug);
  if (!story) {
    return { title: "Seller guide" };
  }

  return {
    title: story.title,
    description: story.summary,
    alternates: { canonical: `${SITE.url}/stories/${story.slug}` },
    openGraph: {
      ...sellerShare,
      title: story.title,
      description: story.summary,
      url: `${SITE.url}/stories/${story.slug}`,
      type: "article",
    },
  };
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const story = getSellerStory(slug);
  if (!story) notFound();
  const url = SITE.url + "/stories/" + story.slug;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.summary,
    url,
    mainEntityOfPage: url,
    author: { "@id": SITE.url + "/#business" },
    publisher: { "@id": SITE.url + "/#business" },
    articleSection: "Seller planning examples",
  };
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE.url },
          {
            name: "Two sales and other situations",
            url: SITE.url + "/stories",
          },
          { name: story.title, url },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <article className="local-page fieldbook">
        <div className="local-layout">
          <div>
            <Link href="/stories">← Two sales and other situations</Link>
            <h1>{story.title}</h1>
            <span className="label">Planning example · {story.location}</span>
            <p className="bookintro">{story.summary}</p>
            <p>{story.intro}</p>
            <SellerContactRow />
            <Link className="inline-flex min-h-[44px] items-center" href="/#get-offer">Request a call about an offer →</Link>
            <p className="buyer-note">We may buy your house or another investor may pay us a fee to take our place.</p>
          </div>
          <aside>
            <h2>{story.hook}</h2>
            <p>{story.handoff}</p>
            <Link href={story.link}>{story.linkLabel} →</Link>
            <p><Link href={"/neighborhoods/" + story.area}>Selling in {story.location.split(",")[0]}</Link></p>
            <Link href="/sell/compare-offers">Compare two written offers</Link>
          </aside>
        </div>
      </article>
    </>
  );
}
