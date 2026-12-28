/* eslint-disable @next/next/no-img-element -- local photography in the site and its offline review */
import { SellerReviews } from "@/components/sell/SellerVoices";
export function CallHours() {
  return (
    <p className="callback">
      Logan usually returns calls Monday through Saturday, 7 am to 8 pm Pacific.
      Sundays are limited.
    </p>
  );
}
export function CallPreference({ when, sms }: { when: string; sms: boolean }) {
  return (
    <div className="readback">
      {when && (
        <p>
          Best time to call <strong>{when}</strong>We’ll try for that time. It
          isn’t a booked appointment.
        </p>
      )}
      <p>
        {sms
          ? "You chose optional text updates."
          : "You didn’t sign up for texts."}
      </p>
    </div>
  );
}
type SalesProps = {
  housesUrl: string;
  media?: Record<string, string>;
  gallery?: () => void;
  onAsk: () => void;
};
export function Sales({ media, gallery, onAsk, housesUrl }: SalesProps) {
  const picture = (
    <img
      alt="A Spokane room with exposed studs"
      loading="lazy"
      width="660"
      height="408"
      src={media?.["inside-1080"] || "/images/seller-home/room-card.webp"}
    />
  );
  return (
    <section
      id="story"
      className="spread wrap section"
      aria-labelledby="deal-head"
    >
      <div className="spread-title">
        <div>
          <p className="kicker">Two local sales</p>
          <h2 id="deal-head">Sold with repairs unfinished</h2>
        </div>
        <p>
          You can ask what we’d pay before you hire a contractor.{" "}
          <a className="link" href={housesUrl}>See what we buy in Spokane →</a>
        </p>
      </div>
      <div className="stories">
        <article>
          <img
            alt="A kitchen with the flooring still missing, eight days after Dominion took title"
            width="660"
            height="408"
            loading="lazy"
            src={media?.secondHouse || "/images/seller-home/second-house.jpg"}
          />
          <p className="kicker">
            Spokane County, WA <i /> October 2026
          </p>
          <h3>The kitchen floor was still bare.</h3>
          <p>
            Logan filmed this kitchen eight days after we bought the house. The floor was ours to finish.
          </p>
        </article>
        <article id="spokane-sale">
          {gallery ? (
            <button
              className="room"
              type="button"
              onClick={gallery}
              aria-label="See all 3 photos of the Spokane house"
            >
              {picture}
              <span>See all 3 photos ↗</span>
            </button>
          ) : (
            picture
          )}
          <p className="kicker">
            Spokane, WA <i /> May 2026
          </p>
          <h3>The walls were still open.</h3>
          <p>
            The owner sold without putting up drywall or replacing the cabinet doors. Another investor paid us a fee to take over the contract and bought the house.
          </p>
        </article>
      </div>
      <aside className="before">
        <div>
          <h3>Who buys my house?</h3>
          <p>
            Sometimes we buy it ourselves. When another investor takes over the contract, that’s called an assignment. You may not know the final buyer when you sign.
          </p>
          <details className="fallback scroll-mt-24" id="buyer-backs-out">
            <summary>What if the other investor backs out?</summary>
            <p>
              We’d try to buy the house ourselves or find another buyer. That could delay closing.
            </p>
            <p>
              We require a nonrefundable deposit from the investor. We keep it if they back out. It doesn’t guarantee your closing date.
            </p>
          </details>
        </div>
        <button type="button" onClick={onAsk} className="link">
          Request a call →
        </button>
      </aside>
      <SellerReviews />
    </section>
  );
}
