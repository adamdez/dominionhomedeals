import { TextQuestion } from "@/components/sell/TextQuestion";
import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Your callback request",
  description: "How to reach Logan at Dominion Homes after requesting a call.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SellThankYouPage() {

  return (
    <>
      <section className="relative overflow-hidden py-28 sm:py-36">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-stone-50 via-forest-50/20 to-stone-50" />
        <div className="pointer-events-none absolute -top-20 -right-20 h-[420px] w-[420px] rounded-full bg-forest-100/35 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-[32px] border border-stone-200 bg-white p-8 shadow-soft sm:p-12">
            <h1 className="mt-6 text-center font-display text-4xl text-ink-700 sm:text-5xl">
              When will Logan call?
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-ink-400 sm:text-lg">
              Logan usually returns calls Monday through Saturday from 7 am to 8 pm Pacific. He’s rarely available on Sundays. You can also reach him at{" "}
              <a
                href={`tel:${SITE.phone.replace(/\D/g, "")}`}
                className="inline-flex min-h-[44px] items-center font-semibold text-forest-600 underline hover:text-forest-700"
              >
                {SITE.phone}
              </a>
              .
            </p>

            <div className="mt-6 text-center text-forest-700"><TextQuestion /></div>
          </div>
        </div>
      </section>
    </>
  );
}
