import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import Link from "next/link";
import { SellerConversation } from "@/components/sell/SellerConversation";
import { SITE } from "@/lib/constants";

const title = "Selling a house with tenants in Spokane or North Idaho";
const description =
  "Talk through an occupied rental before you arrange a visit. See which lease details matter and what Logan will ask about access, repairs and the handoff.";
const path = "/sell/landlord";
const url = SITE.url + path;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...sellerShare, title, description, url, type: "website" },
};

const questions = [
  {
    q: "Do you need to walk through the rental first?",
    a: "We can start by phone. Before a visit, agree on who will handle notice, when the tenant is available and which rooms can be seen. Asking for a call doesn’t book a walkthrough.",
  },
  {
    q: "What if rent is behind?",
    a: "Tell us which months are unpaid and whether there’s an existing payment plan. Ask how any outstanding amounts would be handled at closing. Leave names and account details off the form.",
  },
  {
    q: "What should be settled before the keys change hands?",
    a: "Ask who will explain the change to the tenant. Review any deposits, rent already paid and open repair requests with the buyer and closing office. Put the handoff date in writing.",
  },
];

export default function LandlordPage() {
  return (
    <SellerConversation
      path={path}
      questions={questions}
      heading="Can I sell while my tenant still lives there?"
      intro="Yes. We consider occupied rentals in Spokane County and North Idaho."
      firstStep={
        <>
          <p>We can discuss the lease by phone and plan a visit around the tenant’s schedule.</p>

        </>
      }
      related={
        <p>
          <Link href="/stories/north-spokane-former-rental">Selling after a tenant moves out →</Link><br />
          <Link href="/sell-rental-property-spokane">
            Planning a rental sale in Spokane
          </Link>
        </p>
      }
    />
  );
}
