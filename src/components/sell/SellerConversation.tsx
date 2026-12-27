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
            <h2>Considering an as-is sale?</h2>
            <p>
              You can call Logan before giving an address. He usually returns
              calls Monday through Saturday from 7 am to 8 pm Pacific. Sundays
              are limited.
            </p>
            <p>
              Dominion may buy the house directly or another investor may take
              our place and pay us a fee. You may not know the final buyer when
              you sign.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                className="btn-primary"
                href={"tel:+1" + SITE.phone.replace(/\D/g, "")}
              >
                Call Logan at {SITE.phone}
              </a>
              <a href="#get-offer">Request a call</a>
            </div>
          </aside>
        </div>
        <div className="local-layout divided">
          <section>
            <h2>Before you make a decision</h2>
            {questions.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
            {related}
            <p>
              <Link href="/stories">See who bought two local houses →</Link>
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
