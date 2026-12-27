import { Phone } from "lucide-react";
import { SITE } from "@/lib/constants";
import css from "./SellerVoices.module.css";

const facebook =
  "https://www.facebook.com/permalink.php?story_fbid=pfbid02r9QReiuNnHbdQvgJmEv6e7RKyKFWQ9ChV6s46rkZjFmG9Lp2sTdkSwHiKqkv6MeYl&id=61593696947621&comment_id=1499359954862780";

const reviews = [
  {
    by: "Deborah S.",
    url: "https://maps.app.goo.gl/X4o3daVdwGCz14qb8",
    text: "I have no regrets about selling my home to Dominion Homes. They were easy to communicate with and very helpful to me.",
  },
  {
    by: "Stephanie G.",
    url: "https://maps.app.goo.gl/myyfcnU15dcmQ1JZ7",
    text: "I look forward to seeing what they are able to do with the house when it's finished, it's a little gem that just needed a little love, and the right people that could make the changes.",
  },
] as const;

const taxReview = {
  by: "Daniel P.",
  url: "https://maps.app.goo.gl/oPyjZBJum3q7Wsc4A",
  text: "We caught this error in time to correct the tax problem. He didn't have to help us. He could have left, when we told him that his services were not needed.",
};

function GoogleExcerpt({ by, url, text }: typeof reviews[number] | typeof taxReview) {
  return (
    <figure className={css.voice}>
      <blockquote cite={url}>“{text}”</blockquote>
      <figcaption>
        <strong>{by}</strong>
        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Read the full Google review by ${by}`}>
          Read on Google <span aria-hidden="true">↗</span>
        </a>
      </figcaption>
    </figure>
  );
}

export function SellerReviews() {
  return (
    <section className={css.home} id="reviews" aria-labelledby="review-title">
      <h3 id="review-title">What sellers wrote on Google</h3>
      <div className={css.pair}>
        {reviews.map((review) => <GoogleExcerpt key={review.url} {...review} />)}
      </div>
      <a className={css.next} href="/how-we-calculate-cash-offers-spokane-cda#seller-view">
        How one seller weighed our offer <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}

export function OfferComment() {
  return (
    <section id="seller-view" className={css.band} aria-labelledby="seller-view-title">
      <div className={css.feature}>
        <div>
          <span className={css.label}>Deborah’s sale</span>
          <h2 id="seller-view-title">How did she decide the offer was fair?</h2>
          <div className={css.note}>Deborah had other offers. She needed a closing date that worked for her and a buyer who could take on the repairs.</div>
        </div>
        <figure className={css.voice}>
          <blockquote cite={facebook}>{"“They made it quick and easy - cleaned up the trash, painted, and everything else needed to bring it to market at fair market value. I could never have done it by myself.”"}</blockquote>
          <blockquote cite={facebook}>{"“These guys are good people and care about the seller. Now, they ARE still doing business and they DO still have to make a profit after repairs, so the price they offer won't be FMV. But, it will be fair.”"}</blockquote>
          <figcaption>
            <strong>Deborah</strong>
            <a href={facebook} target="_blank" rel="noopener noreferrer">
              Read her full Facebook comment <span aria-hidden="true">↗</span>
            </a>
          </figcaption>
          <div className={css.context}>Two excerpts from her comment. FMV means fair market value.</div>
        </figure>
        <a className={css.call} href={`tel:+1${SITE.phone.replace(/\D/g, "")}`}>
          <Phone aria-hidden="true" size={19} />
          Call Logan about your offer
        </a>
      </div>
    </section>
  );
}

export function TaxReview() {
  return (
    <section className={css.tax} aria-labelledby="tax-review-title">
      <div>
        <span className={css.label}>A property tax mix-up</span>
        <h2 id="tax-review-title">The payment went to the other parcel.</h2>
        <div className={css.note}>Daniel had two adjoining parcels. Logan noticed that one still showed a balance. Daniel found out the taxes had been paid on the wrong one.</div>
      </div>
      <GoogleExcerpt {...taxReview} />
    </section>
  );
}
