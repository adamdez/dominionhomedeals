"use client";

import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MetaSellerChrome } from "@/components/layout/MetaSellerChrome";
import { useEffect } from "react";
import { sellerEntry } from "../seller-home/entry";
import { usePathname } from "next/navigation";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (
      pathname === "/" ||
      /^\/(neighborhoods|about|stories|how-we-|sell(?:\/|$|-)|we-buy-|cash-home-)/.test(
        pathname || "",
      )
    )
      sellerEntry();
  }, [pathname]);
  if (pathname === "/") return <>{children}</>;

  if (pathname === "/review" || pathname === "/off-market/11211-e-black-rd") {
    return <main id="main-content">{children}</main>;
  }

  if (
    pathname === "/sell/offer-check" ||
    pathname?.startsWith("/sell/offer-check/")
  ) {
    return <MetaSellerChrome>{children}</MetaSellerChrome>;
  }

  const isBook = [
    "/sell-my-house-fast-spokane",
    "/cash-home-buyers-spokane",
    "/we-buy-houses-spokane",
    "/sell-my-house-fast-coeur-d-alene",
    "/sell-house-probate-spokane",
    "/sell-house-with-back-taxes-spokane",
    "/sell-rental-property-spokane",
  ].includes(pathname || "");
  const guide =
    isBook ||
    pathname === "/about" ||
    pathname === "/neighborhoods" ||
    pathname === "/stories" ||
    pathname?.startsWith("/stories/") ||
    pathname === "/sell/foreclosure" ||
    pathname === "/sell/landlord" ||
    pathname === "/sell/as-is" ||
    pathname === "/sell/inherited" ||
    pathname?.startsWith("/neighborhoods/");
  const information = ["/sell", "/sell/guide", "/sell/thank-you", "/how-we-work",
    "/how-we-calculate-cash-offers-spokane-cda", "/privacy", "/terms"].includes(pathname || "");
  const variant = pathname === "/sell/options" ? "options" : "default";

  return (
    <>
      {guide ? (
        <header className="local-head">
          <Link className="local-brand" href="/">
            Dominion Homes<span>Spokane &amp; North Idaho</span>
          </Link>
          <nav aria-label="Seller navigation">
            <Link href="/#questions">Your situation</Link>
            <Link href="/#story">Two local sales</Link>
            <Link href="/#compare">Compare options</Link>
            <Link href="/about">Meet us</Link>
          </nav>
          <a className="local-tel" href="tel:+15098225460">
            509-822-5460
          </a>
        </header>
      ) : (
        <Header variant={variant} />
      )}
      <main id="main-content" className={guide ? "seller-guide" : information ? "seller-information" : undefined}>
        {children}
      </main>
      <Footer variant={variant} />
    </>
  );
}
