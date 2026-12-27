import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { sellerShare } from "@/lib/seller-share";
import { PrintSheet } from "./PrintSheet";
import "./sheet.css";

const url = SITE.url + "/sell/compare-offers";
const title = "Compare Two Cash Offers on Your House";
const description = "Print a one-page worksheet. Check who pays for cleanup, when you get the money and who buys the house if the first buyer changes plans.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { ...sellerShare, title, description, url, type: "website" },
};

const questions = [
  ["Who’s buying?", "Write down the company on the contract. Who will bring the money to closing?"],
  ["What will I pay?", "Start with the written price. Ask the closing company to list your costs, payoffs and any credits separately."],
  ["Can the price change?", "Which repairs are included? Until what date can the buyer inspect, ask for a lower price or walk away?"],
  ["What can I leave?", "Name the items, even the freezer in the garage. Who pays to move them or haul them away?"],
  ["What if the buyer changes?", "Can someone else take over the contract? Who pays any fee? What happens to your date and the deposit if they back out?"],
  ["When can I use the money?", "Check when the funds will reach you. Will you have time to pay for the move before you hand over the keys?"],
  ["Who can confirm it?", "Find the closing company’s phone number yourself. Call and ask who is handling your sale."],
];

export default function OfferWorksheet() {
  return (
    <article className="offer-sheet">
      <div className="sheet-byline">
        <Image src="/images/logo-mark.webp" width={43} height={43} alt="" unoptimized />
        <span>Dominion Homes<small>Spokane &amp; North Idaho</small></span>
        <PrintSheet />
      </div>
      <h1>Compare two cash offers</h1>
      <p className="sheet-lede">
        Take this sheet to both calls. If an answer matters to your move, have
        the buyer show you where it’s written in the offer.
      </p>
      <div className="sheet-columns" aria-hidden="true">
        <span>Questions for each buyer</span><span>First offer</span><span>Second offer</span>
      </div>
      <ol>
        {questions.map(([question, detail]) => (
          <li key={question}>
            <div><h2>{question}</h2><p>{detail}</p></div>
            <div aria-hidden="true" className="paper" /><div aria-hidden="true" className="paper" />
          </li>
        ))}
      </ol>
      <div className="sheet-foot">
        <span>Questions about our offer? Call Logan at <a href={"tel:+1" + SITE.phone.replace(/\D/g, "")}>{SITE.phone}</a>.</span>
        <span>dominionhomedeals.com</span>
      </div>
      <p className="sheet-more"><Link href="/cash-home-buyers-spokane#written-terms">See how two as-is offers can differ →</Link></p>
    </article>
  );
}
