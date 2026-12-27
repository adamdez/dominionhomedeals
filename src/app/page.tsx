import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { SellerHome } from "@/components/seller-home/SellerHome";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import "@/components/seller-home/home.css";
import "@/components/seller-home/home7.css";
import "@/components/seller-home/sales7.css";

const title = "Sell Your House As Is in Spokane & North Idaho | Dominion Homes";
const description =
  "Ask Logan for a cash offer on a house in Spokane or North Idaho, even if it needs repairs. See who bought two local homes and what to ask before signing.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE.url },
  openGraph: {
    title,
    description,
    url: SITE.url,
    type: "website",
    siteName: SITE.name,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};
export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        href="/fonts/seller/Bitter.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <BreadcrumbJsonLd items={[{ name: "Home", url: SITE.url }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": SITE.url + "/#home",
                name: title,
                url: SITE.url,
                description,
                mainEntity: { "@id": SITE.url + "/#as-is" },
                hasPart: {
                  "@type": "WebPageElement",
                  "@id": SITE.url + "/#story",
                  name: "Who actually bought the house?",
                  url: SITE.url + "/#story",
                  description:
                    "A Spokane County purchase by Dominion Group LLC in October 2026 and an assignment to another investor in Spokane in May 2026.",
                },
                isPartOf: { "@id": SITE.url + "/#website" },
                publisher: { "@id": SITE.url + "/#business" },
              },
              {
                "@type": "Service",
                "@id": SITE.url + "/#as-is",
                name: "As-is cash offers for houses in Spokane and North Idaho",
                description:
                  "Dominion Homes may purchase the house or assign the purchase agreement to another investor who pays Dominion a fee.",
                provider: { "@id": SITE.url + "/#business" },
                areaServed: [
                  "Spokane County, Washington",
                  "Kootenai County, Idaho",
                ],
                url: SITE.url,
              },
            ],
          }),
        }}
      />
      <SellerHome />
    </>
  );
}
