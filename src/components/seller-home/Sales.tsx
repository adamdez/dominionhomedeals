/* eslint-disable @next/next/no-img-element -- local photography in the site and its offline review */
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
  media?: Record<string, string>;
  gallery?: () => void;
  onAsk: () => void;
};
export function Sales({ media, gallery, onAsk }: SalesProps) {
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
          <h2 id="deal-head">Who actually bought the house?</h2>
        </div>
        <p>
          Sometimes we buy it. Sometimes we sign an agreement and another
          investor takes our place. Here’s what each looked like in Spokane
          County.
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
          <h3>We bought this one.</h3>
          <p>
            That bare kitchen floor was ours to deal with. The deed recorded on
            October 15 in our company’s name, Dominion Group LLC. Logan took
            this video on October 23. This is a frame from his walkthrough.
          </p>
          <p>
            When we buy, we plan to earn a profit after the repairs and other
            costs. Ask us which repairs we counted when we priced your house.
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
          <h3>Another investor bought this one.</h3>
          <p>
            The walls were open. Cabinet doors were missing in the kitchen. The
            owner didn’t have to finish either room for us to agree on a price.
          </p>
          <p>
            Another investor took our place and paid us a fee. That’s called an
            assignment. The paperwork showed the agreed price and our fee
            separately.
          </p>
        </article>
      </div>
      <aside className="before">
        <div>
          <h3>Who would I work with?</h3>
          <p>
            Logan usually takes your first call. If we plan to bring in another
            investor, we usually do it within a few days. You may not know that
            buyer’s name. Ask us which plan we have in mind for your house.
          </p>
          <details className="fallback">
            <summary>What if that investor backs out?</summary>
            <p>
              We’d try to buy your house ourselves or find another buyer. That
              can change the closing date. If you need to move by a certain day,
              tell Logan up front so you can talk through the timing before you
              sign.
            </p>
            <p>
              We require a nonrefundable deposit from the investor. If they back
              out, that deposit goes to us. It doesn’t guarantee your closing
              date.
            </p>
          </details>
        </div>
        <button type="button" onClick={onAsk} className="link">
          Ask about my sale →
        </button>
      </aside>
      <Review />
    </section>
  );
}

export function Review() {
  return (
    <div className="voices" id="reviews">
      <h3>Read two sellers’ reviews on Google</h3>
      <div className="voices-inner">
        <figure className="proof-link">
          <div className="review-topic">Coordinating a closing date with a move</div>
          <figcaption>
            <a
              href="https://maps.app.goo.gl/myyfcnU15dcmQ1JZ7"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the review about moving ↗
            </a>
          </figcaption>
        </figure>
        <figure className="proof-link">
          <div className="review-topic">Selling a home that felt like too much to handle</div>
          <figcaption>
            <a
              href="https://maps.app.goo.gl/X4o3daVdwGCz14qb8"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the review about selling ↗
            </a>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
