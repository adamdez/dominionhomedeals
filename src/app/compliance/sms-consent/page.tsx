import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE, SMS_CONSENT_TEXT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "SMS Consent Flow Evidence - Dominion Homes",
  description:
    "Public evidence page documenting Dominion Homes, operated by Dominion Group LLC, and its SMS consent opt-in flow for 10DLC / TCR campaign review.",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.dominionhomedeals.com/compliance/sms-consent" },
};

const consentLanguage = SMS_CONSENT_TEXT;

export default function SmsConsentEvidencePage() {
  return (
    <div className="bg-stone-50 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-soft sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-forest-500">
            Compliance Evidence
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold text-ink-600 sm:text-4xl">
            SMS Consent Flow Evidence - Dominion Homes
          </h1>

          <p className="mt-6 text-sm leading-relaxed text-stone-600 sm:text-base">
            This page documents the SMS opt-in flow used on dominionhomedeals.com for 10DLC / TCR
            campaign review. {SITE.name} is operated by {SITE.taxLegalName} and uses the public
            phone number {SITE.phone}. Open the <Link href="/#get-offer" className="underline">homepage callback form</Link> and enter the property address.
            On step two select “Optional text updates” to see the disclosure and the unchecked box.
            Check the box to request texts. Leave it unchecked to request a call only.
            You can request an offer either way.
          </p>

          <section className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
              <h2 className="font-display text-xl font-semibold text-ink-600">Reviewer Facts</h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-stone-700">
                <li>Business: {SITE.legalName}</li>
                <li>Brand: {SITE.name}</li>
                <li>Website: {SITE.url}</li>
                <li>Public phone: {SITE.phone}</li>
                <li>SMS consent checkbox is unchecked by default.</li>
                <li>SMS consent is optional and separate from Privacy Policy and Terms acceptance.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
              <h2 className="font-display text-xl font-semibold text-ink-600">Opt-In Mechanics</h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-stone-700">
                <li>The property address comes first. The name and phone number follow.</li>
                <li>The disclosure appears above the unchecked box in Optional text updates.</li>
                <li>User can continue and submit without checking SMS consent.</li>
                <li>Unchecked submissions are not enrolled in the SMS program.</li>
                <li>Checked submissions store SMS consent state and timestamp.</li>
              </ul>
            </div>
          </section>

          <div className="mx-auto mt-8 max-w-[476px] overflow-hidden rounded-xl border border-stone-200 bg-white p-4">
            <Image unoptimized width={444} height={448}
              src="/compliance/sms-consent-screenshot.png"
              alt="Step two of the homepage form with Optional text updates expanded and the consent box unchecked."
              className="w-full"
            />
          </div>

          <section className="mt-8 rounded-xl border border-stone-200 bg-stone-50 p-5">
            <h2 className="font-display text-xl font-semibold text-ink-600">
              SMS Consent Checkbox Label
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-700">
              {consentLanguage}
            </p>
          </section>

          <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium">
            <Link
              href="/privacy#sms-terms"
              className="rounded-full border border-forest-200 px-4 py-2 text-forest-600 transition-colors hover:border-forest-400 hover:text-forest-700"
            >
              Privacy Policy SMS section
            </Link>
            <Link
              href="/terms"
              className="rounded-full border border-forest-200 px-4 py-2 text-forest-600 transition-colors hover:border-forest-400 hover:text-forest-700"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
