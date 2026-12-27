import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import type { SellerSeoPage } from "@/lib/seller-seo-pages";
import { getSellerSeoUrl } from "@/lib/seller-seo-pages";

export function getSellerSeoMetadata(page: SellerSeoPage): Metadata {
  const url = getSellerSeoUrl(page.slug);
  const showKitchen =
    page.slug === "we-buy-houses-spokane" ||
    page.slug === "cash-home-buyers-spokane";

  return {
    title: page.metaTitle,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.metaTitle,
      description: page.description,
      url,
      type: "website",
      siteName: SITE.name,
      locale: "en_US",
      images: [
        {
          url: showKitchen
            ? "/images/seller-home/kitchen-1080.webp"
            : "/images/seller-home/logan.webp",
          alt: showKitchen
            ? "A Spokane kitchen before repairs in the May sale"
            : "Logan Anyan of Dominion Homes",
        },
      ],
    },
  };
}
