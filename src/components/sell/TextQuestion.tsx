import { SITE } from "@/lib/constants";

export function TextQuestion({ className = "" }: { className?: string }) {
  return (
    <a href={"sms:+1" + SITE.phone.replace(/\D/g, "")}
       aria-label={"Text a question to Dominion Homes at " + SITE.phone}
       className={"inline-flex min-h-[44px] items-center justify-center gap-2 font-semibold underline underline-offset-4 " + className}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
           strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8l-6 3v-4a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3Z" />
        <path d="M7 9h10M7 13h6" />
      </svg>
      Text a question
    </a>
  );
}

export function SellerContactRow() {
  const phoneClean = SITE.phone.replace(/\D/g, "");
  return (
    <div id="direct-contact" className="seller-contact-row">
      <a href={`tel:${phoneClean}`} className="btn-primary">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 3h3.5L10 8.4 7.5 11a15 15 0 0 0 5.5 5.5l2.6-2.5 5.4 2.5V20a1.6 1.6 0 0 1-1.7 1.6C10.7 21 3 13.5 2.4 4.7A1.6 1.6 0 0 1 4 3Z" />
        </svg>
        <span>Call Logan <span className="seller-contact-number">at {SITE.phone}</span></span>
      </a>
      <TextQuestion className="text-forest-600" />
    </div>
  );
}
