import { sellerShare } from "@/lib/seller-share";
import type { Metadata } from "next";
import Link from "next/link";
import { SellerConversation } from "@/components/sell/SellerConversation";
import { SITE } from "@/lib/constants";

const title = "Facing foreclosure in Spokane or North Idaho?";
const description =
  "Check the date on your notice. Find independent help with mortgage payments and learn what to ask a buyer before relying on a sale.";
const path = "/sell/foreclosure";
const url = SITE.url + path;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...sellerShare, title, description, url, type: "website" },
};

const questions = [
  {
    q: "Can you guarantee a sale before a deadline?",
    a: "No. We need to check the house, funding and title work. Ask who will provide the money and what could change the date. Confirm deadlines directly with the company handling your loan.",
  },
  {
    q: "What if I want to keep my home?",
    a: "Tell your mortgage servicer that you want to stay. Ask what options are available and what documents they need. A housing counselor can help you prepare for that discussion.",
  },
  {
    q: "Do I need to make repairs to ask for an offer?",
    a: "No. Tell Logan what needs work. Ask for the price and any conditions in writing before spending money on repairs.",
  },
];

export default function ForeclosurePage() {
  return (
    <SellerConversation
      heading={title}
      path={path}
      questions={questions}
      intro="If there’s a date on your notice, check it with your mortgage servicer today. Don’t wait for a callback from a buyer."
      firstStep={
        <>
          <h2>Start with the company you pay</h2>
          <p>
            Ask what the date means and what you can still do. A conversation
            with us doesn’t change that deadline.
          </p>
          <p>
            For independent help, the Consumer Financial Protection Bureau has a{" "}
            <a href="https://www.consumerfinance.gov/find-a-housing-counselor/">
              housing counselor directory
            </a>{" "}
            and{" "}
            <a href="https://www.consumerfinance.gov/housing/housing-insecurity/help-for-homeowners/">
              guidance for homeowners
            </a>
            .
          </p>
          <p>Keep loan numbers and financial documents out of our form.</p>
        </>
      }
      related={
        <p>
          <Link href="/sell-my-house-fast-spokane">
            What can delay a Spokane closing?
          </Link>
        </p>
      }
    />
  );
}
