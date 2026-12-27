import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/constants";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";

const title = "Meet Logan Anyan and Adam DesJardin";
const description =
  "Meet the Spokane owners of Dominion Group LLC, how an as-is offer works, who can close on your house and how the company gets paid.";
const url = SITE.url + "/about";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...sellerShare, title, description, url, type: "website" },
};
export default function About() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE.url },
          { name: "About", url },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            url,
            name: title,
            description,
            mainEntity: { "@id": SITE.url + "/#business" },
            mentions: ["Logan Anyan", "Adam DesJardin"].map((name) => ({
              "@type": "Person",
              name,
              jobTitle: "Co-owner",
              worksFor: { "@id": SITE.url + "/#business" },
            })),
          }),
        }}
      />
      <article className="local-page">
        <div className="local-layout">
          <div>
            <p className="label">About Dominion Homes</p>
            <h1>Logan Anyan and Adam DesJardin</h1>
            <p>
              We own Dominion Group LLC in Spokane. We use the name Dominion
              Homes when we work with homeowners in Spokane County and North
              Idaho.
            </p>
            <div className="person">
              <Image
                src="/images/seller-home/logan.webp"
                width={76}
                height={76}
                alt="Logan Anyan"
                unoptimized
              />
              <div>
                <strong>Logan Anyan</strong>
                <br />
                Co-owner · Seller calls and walkthroughs
                <br />
                <a href={"tel:+1" + SITE.phone.replace(/\D/g, "")}>Call {SITE.phone}</a>
              </div>
            </div>
            <p>
              You can start with a question and keep the address to yourself. A call doesn’t schedule a visit.
            </p>
            <p>Logan usually returns calls Monday through Saturday from 7 am to 8 pm Pacific. Sundays are limited.</p>
            <div className="border-t border-stone-300 pt-5">
              <strong className="text-lg">Adam DesJardin</strong>
              <br />Co-owner
              <p>One homeowner described how Adam and Logan worked together on the offer and closing dates for a move. <a href="https://maps.app.goo.gl/myyfcnU15dcmQ1JZ7" target="_blank" rel="noopener noreferrer">Read the homeowner’s review ↗</a></p>
            </div>
            <Link href="#buyer" className="buyerjump">
              Who will actually buy my house? ↓
            </Link>
          </div>
          <aside id="buyer">
            <h2>Who buys the house?</h2>
            <p>
              Sometimes Dominion buys it. Sometimes another investor takes our place as buyer and pays us a fee. That’s called an assignment. You may not know the final buyer when you sign.
            </p>
            <p>
              <strong>If your move depends on the sale</strong> ask us to show you what the agreement says if the other investor backs out. Check who would still have to close and when you could get paid.
            </p>
            <Link href="/#story">
              See how two local purchases worked →
            </Link>
            <p>
              <Link href="/#get-offer" className="btn-primary">
                Request a cash offer
              </Link>
            </p>
          </aside>
        </div>
        <div className="local-layout divided">
          <div>
            <h2>Check us out</h2>
            <p>
              Our Spokane office is at {SITE.address.street},{" "}
              {SITE.address.city}, {SITE.address.state} {SITE.address.zip}. Office hours are Monday through Friday, 8 am to 5 pm Pacific. Call ahead if you’d like to meet.
            </p>
            <p>
              <a href={SITE.profiles.googleBusiness}>
                Google profile and reviews ↗
              </a>
              <br />
              <a href={SITE.profiles.bbbBusiness}>
                Dominion Group LLC at the BBB ↗
              </a>
            </p>
          </div>
          <div>
            <h2>Compare the numbers</h2>
            <p>
              If fixing the house would leave you more money, it’s worth finding
              that out before you agree to sell.
            </p>
            <Link href="/#compare">Compare selling with listing →</Link>
          </div>
        </div>
      </article>
    </>
  );
}
