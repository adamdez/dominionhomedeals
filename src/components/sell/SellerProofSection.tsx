import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { SELLER_PROOF, type SellAngle } from "@/lib/sell-proof";

export function SellerProofSection({ angle }: { angle: SellAngle }) {
  const phoneClean = SITE.phone.replace(/\D/g, "");
  const founder = SELLER_PROOF.founder;

  return (
    <section className="border-y border-stone-200 bg-white">
      <div className="section-wrap">
        <div className="grid gap-8 xl:grid-cols-[1.02fr_0.98fr]">
          <div className="rounded-[28px] border border-stone-200 bg-stone-50 p-6 shadow-sm sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest-500">
              Who will call you
            </p>
            <div className="mt-5 flex items-center gap-4">
              <div className="relative h-20 w-20 overflow-hidden rounded-full ring-4 ring-white">
                <Image
                  src={founder.image}
                  alt={`${founder.name} headshot`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-display text-3xl leading-tight text-ink-600">
                  {founder.name}
                </h2>
                <p className="mt-1 text-sm font-medium uppercase tracking-[0.18em] text-ink-300">
                  {founder.title}
                </p>
              </div>
            </div>

            <p className="mt-4 text-base leading-relaxed text-ink-500">
              {angle === "default" ? "Logan will ask about the house and when you’d like to sell. You can decide together whether to set up a visit." : founder.introByAngle[angle]}
            </p>
            {founder.introVideoEmbedUrl ? (
              <div className="mt-6 overflow-hidden rounded-[24px] border border-stone-200 bg-black shadow-sm">
                <div className="aspect-video">
                  <iframe
                    className="h-full w-full"
                    src={founder.introVideoEmbedUrl}
                    title={`${founder.firstName} intro video`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : founder.introVideoSrc ? (
              <div className="mt-6 rounded-[24px] border border-stone-200 bg-black p-3 shadow-sm">
                <div className="mx-auto max-w-[320px] overflow-hidden rounded-[18px] bg-black">
                  <video
                    className="aspect-[9/16] w-full"
                    controls
                    playsInline
                    preload="none"
                  >
                    <source src={founder.introVideoSrc} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${phoneClean}`} className="btn-secondary !px-5 !py-3">
                Call {SITE.phone}
              </a>
              <a href="#get-offer" className="btn-primary !px-5 !py-3">
                Request a call
              </a>
            </div>
          </div>

          <div className="py-3">
            <h2 className="font-display text-3xl text-ink-600">Two Spokane County houses sold as is</h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 xl:grid-cols-1">
              <Link className="group block" href="/stories#may">
                <Image unoptimized src="/images/seller-home/kitchen-1080.webp" width={540} height={310}
                  className="aspect-[2/1] w-full rounded-xl object-cover" alt="Spokane kitchen with cabinet doors missing" />
                <h3 className="mt-3 text-lg font-semibold text-forest-700 underline underline-offset-4">Spokane · May 2026</h3>
                <p className="mt-2 text-ink-500">The seller left the kitchen unfinished. Another investor paid us a fee to take over the contract and bought the house.</p>
              </Link>
              <Link className="group block" href="/stories#october">
                <Image unoptimized src="/images/seller-home/second-house.jpg" width={540} height={310}
                  className="aspect-[2/1] w-full rounded-xl object-cover" alt="The unfinished kitchen floor after Dominion bought the house" />
                <h3 className="mt-3 text-lg font-semibold text-forest-700 underline underline-offset-4">Spokane County · October 2026</h3>
                <p className="mt-2 text-ink-500">We bought the house with the kitchen floor still bare. The seller left the flooring to us.</p>
              </Link>
            </div>
            <a className="mt-5 inline-flex min-h-[44px] items-center font-semibold text-forest-700 underline underline-offset-4" href={SITE.profiles.googleBusiness}>Read our Google reviews ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
