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

            <p className="mt-6 text-base leading-relaxed text-ink-400">
              {founder.introByAngle[angle]}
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
                Start With The Address
              </a>
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest-500">
                Read the original reviews
              </p>
              <p className="mt-4 text-base text-ink-500">
                <a className="underline underline-offset-4" href={SITE.profiles.googleBusiness}>See Dominion Homes on Google</a>
              </p>
            </div>

            <div className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest-500">
                Common Local Situations
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-400">
                These are planning examples. You can also <Link href="/stories" className="underline">see two actual sales</Link>.
              </p>
              <div className="mt-5 space-y-4">
                {SELLER_PROOF.localDealSnapshots.map((snapshot) => (
                  <article
                    key={snapshot.id}
                    className="rounded-[24px] border border-stone-200 bg-stone-50 p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-ink-600">{snapshot.title}</p>
                        <p className="text-xs uppercase tracking-[0.16em] text-ink-300">
                          {snapshot.location}
                        </p>
                      </div>
                      <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-600">
                        {snapshot.situation}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-ink-400">
                      {snapshot.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
