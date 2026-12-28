import { SellerContactRow } from "@/components/sell/TextQuestion";
import Link from "next/link";
import { LeadForm } from "@/components/forms/LeadForm";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { SITE } from "@/lib/constants";

type Conversation = {
  heading: string;
  path: string;
  intro: string;
  firstStep: React.ReactNode;
  questions: { q: string; a: string }[];
  related: React.ReactNode;
};

export function SellerConversation({
  heading,
  path,
  intro,
  firstStep,
  questions,
  related,
}: Conversation) {
  return (
    <>
      <FaqJsonLd faqs={questions} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE.url },
          { name: heading, url: SITE.url + path },
        ]}
      />
      <article className="local-page fieldbook">
        <div className="local-layout">
          <div>
            <Link href="/sell/guide">← Seller guide</Link>
            <h1>{heading}</h1>
            <p className="bookintro">{intro}</p>
            {firstStep}
          </div>
          <aside>
            <h2>Ask Logan about an offer</h2>
            <SellerContactRow />
            <a className="inline-flex min-h-[44px] items-center" href="#get-offer">Request a call →</a>
            <p>We may buy your house or another investor may pay us a fee to take our place. You may not know the final buyer when you sign.</p>
            <p>Logan usually returns calls Monday through Saturday from 7 am to 8 pm Pacific. Sundays are limited.</p>
          </aside>
        </div>
        <div className="local-layout divided">
          <section>
            <h2>More about the sale</h2>
            {questions.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
            {related}
            <p>
              <Link href="/stories">See two houses sold as is →</Link>
            </p>
          </section>
          <div id="get-offer" className="min-w-0 scroll-mt-24">
            <LeadForm
              intro="Ask Logan to call about your house. Start with the property address."
              submitLabel="Request a call"
            />
          </div>
        </div>
      </article>
    </>
  );
}
