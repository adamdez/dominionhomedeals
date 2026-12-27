import { Sales, CallHours, CallPreference } from "./Sales";
/* eslint-disable @next/next/no-img-element -- art-directed local WebP files with fixed sizes also used by the private offline build */
import {
  useState,
  useRef,
  useEffect,
  type FormEvent,
  type ReactNode,
  type SyntheticEvent,
  type TouchEvent,
  type MouseEvent,
} from "react";
import {
  SITE,
  SMS_CONSENT_TEXT,
  SMS_CTA_DISCLOSURE,
} from "../../lib/constants";
import { HouseList } from "./HouseList";
import { propertyAddress } from "./location";
export type Inquiry = {
  email: string;
  condition: string;
  timeline: string;
  addr: string;
  need: string;
  name: string;
  tel: string;
  when: string;
  sms: boolean;
  trap: string;
};
type Props = {
  submit?: (seller: Inquiry) => Promise<boolean>;
  step?: () => void;

  media?: Record<string, string>;
  previewLinks?: Record<string, string>;
};
const empty: Inquiry = {
  email: "",
  condition: "",
  timeline: "",
  addr: "",
  need: "",
  name: "",
  tel: "",
  when: "",
  sms: false,
  trap: "",
};
const photos = [
  [
    "kitchen-1080",
    "The kitchen with missing cabinet doors",
    "Kitchen before repairs",
  ],
  [
    "living-1080",
    "The living area with flooring removed and an open ceiling",
    "Living room",
  ],
  ["inside-1080", "Exposed wall framing before repairs", "Open walls"],
];

const groups: [string, [string, string][]][] = [
  [
    "Spokane County",
    [
      ["/neighborhoods/airway-heights", "Airway Heights"],
      ["/neighborhoods/cheney", "Cheney"],
      ["/neighborhoods/deer-park", "Deer Park"],
      ["/neighborhoods/downtown-spokane", "Downtown Spokane"],
      ["/neighborhoods/elk", "Elk"],
      ["/neighborhoods/liberty-lake", "Liberty Lake"],
      ["/neighborhoods/mead", "Mead"],
      ["/neighborhoods/medical-lake", "Medical Lake"],
      ["/neighborhoods/millwood", "Millwood"],
      ["/neighborhoods/nine-mile-falls", "Nine Mile Falls"],
      ["/neighborhoods/north-spokane", "North Spokane"],
      ["/neighborhoods/otis-orchards", "Otis Orchards"],
      ["/neighborhoods/south-hill", "South Hill"],
      ["/neighborhoods/spangle", "Spangle"],
      ["/neighborhoods/spokane-valley", "Spokane Valley"],
    ],
  ],
  [
    "Kootenai County",
    [
      ["/neighborhoods/athol", "Athol"],
      ["/neighborhoods/coeur-d-alene", "Coeur d’Alene"],
      ["/neighborhoods/dalton-gardens", "Dalton Gardens"],
      ["/neighborhoods/harrison", "Harrison"],
      ["/neighborhoods/hauser", "Hauser"],
      ["/neighborhoods/hayden", "Hayden"],
      ["/neighborhoods/post-falls", "Post Falls"],
      ["/neighborhoods/rathdrum", "Rathdrum"],
      ["/neighborhoods/spirit-lake", "Spirit Lake"],
      ["/neighborhoods/worley", "Worley"],
    ],
  ],
  [
    "Compare ways to sell",
    [
      ["/neighborhoods", "All the areas we cover"],
      ["/sell-my-house-fast-spokane", "Selling quickly in Spokane"],
      ["/sell-my-house-fast-coeur-d-alene", "Selling in Coeur d’Alene"],
      ["/we-buy-houses-spokane", "What we buy in Spokane"],
      ["/cash-home-buyers-spokane", "Check a buyer’s credentials"],
      ["/how-we-work", "From first call to closing"],
      ["/how-we-calculate-cash-offers-spokane-cda", "What goes into our offer"],
      ["/sell/guide", "Guide to selling a house"],
    ],
  ],
  [
    "Help with a specific situation",
    [
      ["/sell/as-is", "A house that needs work"],
      ["/sell/inherited", "An inherited house"],
      ["/sell-house-probate-spokane", "Probate in Spokane"],
      ["/sell-house-with-back-taxes-spokane", "Back taxes"],
      ["/sell/landlord", "Working with tenants"],
      ["/sell-rental-property-spokane", "Selling a Spokane rental"],
      ["/sell/foreclosure", "Foreclosure questions"],
      ["/stories", "Two sales and three seller guides"],
      [
        "/stories/north-spokane-former-rental",
        "A former rental in North Spokane",
      ],
      ["/stories/post-falls-vacant-relocation", "Moving away from Post Falls"],
      [
        "/stories/spokane-valley-inherited-rambler",
        "An inheritance in Spokane Valley",
      ],
    ],
  ],
];
const saleQuestions = [
  [
    "Ask an agent",
    "What have buyers actually paid for houses in this condition? Which ones sat, had price cuts or never sold?",
  ],
  [
    "Before you accept",
    "Is the buyer asking for a lower price, a credit toward closing or both? What could they still ask for after inspection?",
  ],
  [
    "Ask about financing",
    "If the buyer uses a VA, FHA or other loan, could a repair be required before closing? Who pays for the work and a return visit?",
  ],
  [
    "If it takes longer",
    "How long might it take to find a buyer and close? Which mortgage payments, utilities, insurance and other bills would I still have?",
  ],
  [
    "Ask the direct buyer",
    "Did you count the roof in the offer? Could you lower the price later? Who pays for cleanup if another buyer takes your place?",
  ],
  [
    "Check with the closing office",
    "Can you put the payoff, fees, credits and other deductions in writing for each actual offer? When do I get paid and when do I hand over the keys?",
  ],
] as const;
function SellerQuestions() {
  const [checked, setChecked] = useState<number[]>([]);
  const save = () => {
    const text = [
      "Questions before I sell",
      "",
      ...saleQuestions.map(
        ([title, q], i) =>
          (checked.includes(i) ? "[x] " : "[ ] ") + title + "\n" + q + "\n",
      ),
      "Ask for updated written terms if anything changes. Check the closing figures with your closing office.",
    ].join("\n");
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "Questions before I sell.txt";
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 3000);
  };
  return (
    <div className="sheet sale-questions">
      <div className="sheet-head">
        <strong>Before I sign</strong>
        <button
          type="button"
          className="link"
          id="reset"
          onClick={() => setChecked([])}
        >
          Clear marks
        </button>
      </div>
      <p className="note">
        Check off answers as you get them. The marks stay on this page until you
        reload or leave.
      </p>
      {saleQuestions.map(([title, body], i) => (
        <label key={title}>
          <input
            type="checkbox"
            checked={checked.includes(i)}
            onChange={(e) =>
              setChecked(
                e.target.checked
                  ? [...checked, i]
                  : checked.filter((v) => v !== i),
              )
            }
          />
          <span>
            <strong>{title}</strong>
            {body}
          </span>
        </label>
      ))}
      <div className="save-list">
        <button type="button" className="primary" onClick={save}>
          Save my questions ↓
        </button>
        <span role="status">
          {checked.length} of {saleQuestions.length} answered
        </span>
      </div>
    </div>
  );
}
type Stage =
  "list" | "house" | "contact" | "about" | "call" | "done" | "uncertain";
export function HomeCore({ submit, step, media, previewLinks }: Props) {
  const preview = !submit;
  const number = SITE.phone;
  const src = (name: string) =>
    media?.[name] || "/images/seller-home/" + name + ".webp";
  const url = (path: string) =>
    preview ? (previewLinks?.[path] ?? SITE.url + path) : path;
  const [nav, setNav] = useState(false),
    [pos, showPhoto] = useState(0);
  const [seller, update] = useState(empty),
    [stage, go] = useState<Stage>("house");
  const [sending, send] = useState(false),
    [error, warn] = useState("");
  const menu = useRef<HTMLButtonElement>(null),
    panel = useRef<HTMLDialogElement>(null),
    zoom = useRef<HTMLDialogElement>(null);
  const touch = useRef<[number, number] | null>(null),
    swipe = useRef(false),
    locked = useRef(false);
  const [preference, remember] = useState({ when: "", sms: false });
  const [pair, setPair] = useState("");
  const [enlarged, setEnlarged] = useState(false);
  const photo = (n: number) => showPhoto((n + photos.length) % photos.length);
  const openPhoto = (n: number) => {
    photo(n);
    setEnlarged(true);
    zoom.current?.showModal();
  };
  const begin = (e: TouchEvent) => {
    const t = e.touches[0];
    swipe.current = false;
    touch.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
  };
  const end = (e: TouchEvent) => {
    if (!touch.current) return;
    const t = e.changedTouches[0],
      x = t.clientX - touch.current[0],
      y = t.clientY - touch.current[1];
    touch.current = null;
    if (Math.abs(x) > 44 && Math.abs(x) > 1.5 * Math.abs(y)) {
      swipe.current = true;
      photo(pos + (x < 0 ? 1 : -1));
    }
  };
  const open = (s: Stage, need = "") => {
    if (s === "house") update({ ...empty, need });
    go(s);
    warn("");
    setNav(false);
    if (!panel.current?.open) panel.current?.showModal();
    requestAnimationFrame(() => {
      document.getElementById("dialogTitle")?.focus({ preventScroll: true });
      if (panel.current) panel.current.scrollTop = 0;
    });
  };
  const ask = (need = "") => open("house", need);
  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && nav) {
        setNav(false);
        menu.current?.focus();
      }
    };
    const outside = (e: Event) => {
      if (e.target instanceof Element && !e.target.closest("#nav,#menu"))
        setNav(false);
    };
    const route = () => {
      if (location.hash === "#get-offer") open("house");
    };
    const load = (e: Event) => {
      if (preview) setPair((e as CustomEvent<string>).detail);
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    if (preview) document.addEventListener("ownerphoto", load);
    window.addEventListener("hashchange", route);
    if (!nav) route();
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("ownerphoto", load);
      window.removeEventListener("hashchange", route);
    };
  }, [nav, preview]);
  function call(children: ReactNode, cls = "call") {
    const label =
      cls === "speak"
        ? "Call Logan at Dominion Homes at " + number
        : "Call Dominion Homes at " + number;
    return preview ? (
      <button
        type="button"
        data-call=""
        className={cls}
        aria-label={label}
        onClick={() => open("call")}
      >
        {children}
      </button>
    ) : (
      <a
        href={"tel:+1" + number.replace(/\D/g, "")}
        className={cls}
        data-call=""
        aria-label={label}
      >
        {children}
      </a>
    );
  }
  const phone = (
    <>
      <svg aria-hidden="true">
        <use href="#phone" />
      </svg>
      {number}
    </>
  );
  const portrait = (
    <img
      className="portrait"
      src={pair || src("logan")}
      alt={pair ? "Logan Anyan and Adam DesJardin" : "Logan Anyan"}
      width={64}
      height={64}
    />
  );
  const change = (key: keyof Inquiry, value: boolean | string) => {
    warn("");
    update((prev) => ({ ...prev, [key]: value }));
  };
  function invalid(id: string, text: string) {
    warn(text);
    document.getElementById(id)?.focus();
  }
  async function next(e: FormEvent) {
    e.preventDefault();
    if (locked.current) return;
    if (stage === "house") {
      const a = seller.addr.trim();
      if (!/[a-z]/i.test(a) || !/\d/.test(a) || a.split(/[\s,]+/).length < 3)
        return invalid(
          "addr",
          "Include the street number and city with the street name.",
        );
      if (!/\b(WA|ID|Washington|Idaho)\b(\s+\d{5}(-\d{4})?)?$/i.test(a))
        return invalid(
          "addr",
          "Add WA or ID after the city so we know where the house is.",
        );
      if (!propertyAddress(a))
        return invalid(
          "addr",
          "Include the city after the street. Try 123 Main St, Spokane WA.",
        );
      open("contact");
      step?.();
      return;
    }
    if (seller.name.trim().length < 2)
      return invalid("name", "Enter your name.");
    if (
      !/^1?[2-9]\d{2}[2-9]\d{6}$/.test(seller.tel.replace(/\D/g, "")) ||
      /[^0-9+() .-]/.test(seller.tel)
    )
      return invalid("tel", "Enter your phone number with its area code.");
    if (seller.trap) return;
    locked.current = true;
    send(true);
    try {
      const accepted = submit ? await submit(seller) : true;
      if (accepted) {
        remember({ when: seller.when.trim(), sms: seller.sms });
        update(empty);
        open("done");
      } else open("uncertain");
    } catch {
      open("uncertain");
    } finally {
      locked.current = false;
      send(false);
    }
  }
  const title = {
    list: "Plan a cleanout",
    house: "Request a cash offer",
    contact: "How can we reach you?",
    about: "Meet Logan and Adam",
    call: "Call Dominion Homes",
    done: preview ? "Preview complete" : "We received your request",
    uncertain: "We couldn’t confirm receipt.",
  };
  function close() {
    if (locked.current) return;
    panel.current?.close();
    if (location.hash === "#get-offer")
      history.replaceState(null, "", location.pathname + location.search);
  }
  function toggle(e: SyntheticEvent<HTMLDetailsElement>) {
    if (e.currentTarget.open)
      document
        .querySelectorAll<HTMLDetailsElement>(".answers details")
        .forEach((d) => {
          if (d !== e.currentTarget) d.open = false;
        });
  }
  function arrow(e: MouseEvent<HTMLButtonElement>) {
    photo(pos + Number(e.currentTarget.dataset.dir));
  }
  return (
    <div id="top" className={pair ? "dh doorstep pair" : "dh doorstep"}>
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="defs"
        xmlns="http://www.w3.org/2000/svg"
      >
        <symbol id="arrow" viewBox="0 0 24 24">
          <path d="M3 12h17m-7-7 7 7-7 7" />
        </symbol>
        <symbol id="phone" viewBox="0 0 24 24">
          <path d="M4 3h3.5L10 8.4 7.5 11a15 15 0 0 0 5.5 5.5l2.6-2.5 5.4 2.5V20a1.6 1.6 0 0 1-1.7 1.6C10.7 21 3 13.5 2.4 4.7A1.6 1.6 0 0 1 4 3Z" />
        </symbol>
        <symbol id="pin" viewBox="0 0 24 24">
          <path d="M19.5 10c0 5.6-7.5 12-7.5 12S4.5 15.6 4.5 10a7.5 7.5 0 1 1 15 0Z" />
          <circle cx="12" cy="10" r="2.65" />
        </symbol>
        <symbol id="cross" viewBox="0 0 24 24">
          <path d="M5 12h14M12 5v14" />
        </symbol>
        <symbol id="lines" viewBox="0 0 24 24">
          <path d="M2 5h20M2 12h20M2 19h20" />
        </symbol>
      </svg>
      <header>
        <div className="wrap head">
          <a className="brand" href="#top">
            <img
              src={media?.logo || "/images/logo-mark.webp"}
              width="52"
              height="51"
              alt=""
            />
            <span>
              Dominion Homes<small>Spokane &amp; North Idaho</small>
            </span>
          </a>
          <nav
            id="nav"
            className={nav ? "show" : ""}
            onClick={() => setNav(false)}
            aria-label="Main navigation"
          >
            <a href="#questions">Your situation</a>
            <a href="#story">Who buys it?</a>
            <a href="#compare">Compare offers</a>
            <button data-about="" onClick={() => open("about")}>
              Meet us
            </button>
          </nav>
          {call(phone)}
          <button
            id="menu"
            ref={menu}
            onClick={() => setNav(!nav)}
            aria-label="Menu"
            aria-controls="nav"
            aria-expanded={nav}
          >
            <svg aria-hidden="true">
              <use href={nav ? "#cross" : "#lines"} />
            </svg>
          </button>
        </div>
      </header>
      <main id="main-content">
        <section className="hero" aria-labelledby="intro">
          <div className="copy">
            <p className="area">
              <svg aria-hidden="true">
                <use href="#pin" />
              </svg>
              Spokane &amp; North Idaho
              <a className="hear" href="#reviews">
                Seller reviews ↓
              </a>
            </p>
            <h1 id="intro">
              Sell your house
              <br /> <span>just as it is.</span>
            </h1>
            <p className="lead">
              Ask for a cash offer while the garage is still full and the roof
              still leaks.
            </p>
            <p className="buyer-first">
              We may buy your house or another investor may pay us a fee to take
              our place. <a href="#story">See both sales</a>
            </p>
            <div className="owners">
              <button
                type="button"
                className="meet"
                data-about=""
                onClick={() => open("about")}
                aria-label="Meet Logan and Adam"
              >
                {portrait}
              </button>
              <div>
                <strong>
                  {pair ? "Logan Anyan & Adam DesJardin" : "Logan Anyan"}
                </strong>
                {!pair && <span className="byline"> · Co-owner</span>}
                <p>Ask Logan a question before you share an address.</p>
              </div>
            </div>
            <div className="buttons" id="get-offer">
              {call(
                <>
                  <svg aria-hidden="true">
                    <use href="#phone" />
                  </svg>{" "}
                  Call Logan
                </>,
                "speak",
              )}
              <button className="link" data-offer="" onClick={() => ask()}>
                Request a cash offer{" "}
                <svg aria-hidden="true">
                  <use href="#arrow" />
                </svg>
              </button>
            </div>
            <p className="hint">
              Logan usually returns calls Monday through Saturday from 7 am to 8
              pm Pacific.{" "}
              <a className="hours-link" href="#availability">
                Limited Sundays.
              </a>
            </p>
            {!preview && (
              <noscript>
                <p>
                  Call {number} to request an offer. The online form needs
                  JavaScript.
                </p>
                <style>
                  {
                    ".dh [data-offer], .dh [data-about], .dh .arrows, .dh .thumbs, .dh .enlarge {display:none!important}"
                  }
                </style>
              </noscript>
            )}
          </div>
          <figure
            className="gallery"
            aria-label="Photos of one Spokane house before repairs"
          >
            <div
              className="slides"
              onTouchStart={begin}
              onTouchEnd={end}
              onClick={() => {
                if (!swipe.current) openPhoto(pos);
                swipe.current = false;
              }}
            >
              {photos.map(([file, alt], i) => (
                <img
                  key={file}
                  src={src(file)}
                  srcSet={
                    i === 0
                      ? src("kitchen-640") +
                        " 640w, " +
                        src("kitchen-800") +
                        " 800w, " +
                        src("kitchen-wide") +
                        " 1080w"
                      : undefined
                  }
                  sizes={i === 0 ? "(max-width: 760px) 100vw, 50vw" : undefined}
                  alt={alt}
                  hidden={pos !== i}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              ))}
            </div>
            <button
              className="enlarge"
              onClick={() => openPhoto(pos)}
              aria-label="Enlarge house photos"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6" />
              </svg>
            </button>
            <figcaption>
              <div className="photo-title">
                <span className="caption" aria-live="polite">
                  Spokane <i></i> {photos[pos][2]}
                </span>
                <a href="#spokane-sale">
                  Another investor bought it{" "}
                  <svg aria-hidden="true">
                    <use href="#arrow" />
                  </svg>
                </a>
              </div>
              <div className="arrows">
                <button
                  onClick={arrow}
                  data-dir="-1"
                  aria-label="Previous house photo"
                >
                  <svg aria-hidden="true">
                    <use href="#arrow" />
                  </svg>
                </button>
                <button
                  onClick={arrow}
                  data-dir="1"
                  aria-label="Next house photo"
                >
                  <svg aria-hidden="true">
                    <use href="#arrow" />
                  </svg>
                </button>
              </div>
            </figcaption>
            <div
              className="thumbs"
              role="group"
              aria-label="View the house before repairs"
            >
              {photos.map(([file, , title], index) => (
                <button
                  key={file}
                  type="button"
                  aria-label={title}
                  aria-pressed={index === pos}
                  onClick={() => photo(index)}
                >
                  <img
                    src={src("thumb-" + (index + 1))}
                    width="82"
                    height="56"
                    alt=""
                  />
                </button>
              ))}
              <span aria-hidden="true">
                0{pos + 1} / 0{photos.length}
              </span>
            </div>
          </figure>
        </section>
        <section className="straight wrap" aria-labelledby="who-buys">
          <div>
            <h2 id="who-buys">Who buys my house?</h2>
            <p className="buyer">
              Ask Logan if Dominion can fund your sale directly. If we bring in
              another buyer and they back out, your closing date could change.{" "}
              <a href="#story">See both sales</a>
            </p>
          </div>
          <div className="shortcuts">
            <button type="button" data-about="" onClick={() => open("about")}>
              Meet Logan and Adam{" "}
              <svg aria-hidden="true">
                <use href="#arrow" />
              </svg>
            </button>
            <a href="#reviews">
              Read seller reviews{" "}
              <svg aria-hidden="true">
                <use href="#arrow" />
              </svg>
            </a>
            <a href="#compare">
              What could change before closing?{" "}
              <svg aria-hidden="true">
                <use href="#arrow" />
              </svg>
            </a>
          </div>
        </section>
        <section
          className="situations dark"
          id="questions"
          aria-labelledby="situ-title"
        >
          <div className="wrap split">
            <div className="situ-left">
              <h2 id="situ-title">Where should we start?</h2>
              <p>
                You don’t have to empty the house to show us around. We can
                start with the room you’re worried about.
              </p>
              <svg
                aria-hidden="true"
                viewBox="0 0 660 149"
                className="river"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <g id="pine">
                    <path d="M0 0v-105m-4 12 4-12 5 12m-11 9 6-14 7 14m-17 11 10-17 11 17M-14-61 0-82l14 21M-16-50 0-71l16 21m-36 14L0-61l19 25m-40 13L0-50l20 27M-24-8 0-37 24-8" />
                    <path d="M-14-31 0-42l12 8m-24 14 12-8 14 12m-25-34 11-11 9 12m-18-18 9-7 9 9" />
                  </g>
                  <g id="tower">
                    <path d="M0 0v-74l-1-6h26l-1 6V0M0-80v-5h24v5m-23-5 11-21 11 21m-11-21v-7M1-58h22M1-54h22M6 0v-48h4V0m5 0v-48h4V0M-1-72h26" />
                    <circle cx="12" cy="-65" r="5" />
                    <path d="M12-69v4h3" />
                  </g>
                  <g id="arch">
                    <path d="M0 0q37-55 74 0M0-7q37-54 74 0M0-37V0m5-37v23m8-23v15m9-15v7m8-7v4m14-4v4m8-4v8m9-8v14m8-14v23" />
                  </g>
                </defs>
                <g opacity=".45">
                  <path d="M-5 81q39-23 71-14 19 1 41-12 34-21 65 3l35-13q33-11 60 10l14 4q48-26 69-19l31 10 46-9 30 11 34-2 22 12 33-9 34 14 35-2 29 7" />
                  <path d="M-4 103q73-30 109-17l54-10 26 1 44-11 57 6 18-9 65 7 36-8 27 5m60 16 43-7 20 4 18-8 23 6 20-2" />
                  <path d="M223 96V68h16V53h18v43m2-26h16v26m2 0V61h31v35m3-25h15v25m1-16h12v16m-54-27v11m6-11v11m6-11v11m4-11v11m-56-11v11m6-11v11" />
                </g>
                <g>
                  <use
                    href="#tower"
                    transform="translate(357 104) scale(.86)"
                  />
                  <path d="M398 104Q442 86 470 20q-5 43 59 81M470 23l-6 79m6-81-19 81m18-76-38 75m39-72 7 74m-7-81 21 80m-21-80 37 80m-90-10c42-8 75-11 103 0m-97-5q53-24 84-8m-76 1q28-21 65-15" />
                  <use
                    href="#pine"
                    transform="translate(105,147) scale(1.28)"
                  />
                  <use href="#pine" transform="translate(141,146) scale(.74)" />
                  <use href="#pine" transform="translate(62,146) scale(.95)" />
                  <use href="#pine" transform="translate(28,146) scale(1.35)" />
                  <use href="#pine" transform="translate(169,134) scale(.61)" />
                  <use href="#pine" transform="translate(188,136) scale(.44)" />
                  <use href="#pine" transform="translate(559,127) scale(.6)" />
                  <use href="#pine" transform="translate(584,129) scale(.82)" />
                  <use href="#pine" transform="translate(607,130) scale(.51)" />
                  <use href="#arch" x="211" y="138" />
                  <use href="#arch" x="285" y="138" />
                  <use href="#arch" x="359" y="138" />
                  <use href="#arch" x="433" y="138" />
                  <path d="M192 96h348m-344 5h338m-350 6h25m298 0h37m-339-11v-9m0 0h311m0 0v9m-239-8v8m81-8v8m80-8v8m-222-3h291" />
                  <path d="M5 142q80-3 138 3l33-7 6-5 13-2 5-4 15 4 14-2 7 4 21 4m182 3 34-1 14-3 15-1 9-6 16 3 9-7 17 2 10-4 34 8 15-2 18 4M145 146h103m55-4h48m-18-6h44m-11 10h62m-18-9h17m66 7h75m-217-16h27m-109 18h32m107-13h28m18 13h73m6-10h64" />
                </g>
              </svg>
            </div>
            <div className="answers">
              <details onToggle={toggle} id="timing">
                <summary>
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M7 3v5m10-5v5M3 11h18m-13 5 2 2 5-5" />
                  </svg>
                  Can you buy it by my deadline?
                </summary>
                <div>
                  <p>
                    Tell Logan two dates. When do you need the money, and when
                    can you turn over the keys? If either is fixed, say so
                    before anyone schedules a visit.
                  </p>
                  <div className="conversation">
                    <p>
                      “If nobody takes your place, can Dominion still buy it
                      with its own money by Friday?”
                    </p>
                    {call("Ask Logan about your date", "link")}
                  </div>
                  <p>
                    A direct purchase depends on the house, the price and
                    available funds. Ask to see proof of funds and check the
                    dates with the closing office. If the sale depends on
                    another buyer, their deposit doesn’t protect your move date.
                  </p>
                  <button
                    className="link"
                    data-offer=""
                    onClick={() =>
                      ask("I need time to move. Can we talk about the date?")
                    }
                  >
                    Request a call about my date
                  </button>
                  <p><a className="link" href={url("/sell-my-house-fast-spokane")}> What could delay a Spokane closing?</a></p>
                </div>
              </details>
              <details onToggle={toggle} id="inherited">
                <summary>
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="m3 7 9-5 9 5-9 5zM3 7v10l9 5 9-5V7M12 12v10m-4.5-17.5 9 5V13" />
                  </svg>
                  I inherited a house full of things.
                </summary>
                <div>
                  <p>
                    If you live hours away you can start by phone before making
                    the drive. The garage can stay full for a visit. Tell Logan
                    what your family wants to keep and what you’d like to leave.
                    Ask us to put the items, cleanup cost and who handles it in
                    writing. If the buyer changes, check that those terms stay
                    the same.
                  </p>
                  <div className="conversation">
                    <p>
                      “I live out of town. Can I take the family photos and
                      leave the furniture?”
                    </p>
                    {call("Call Logan before you drive", "link")}
                  </div>
                  <button
                    className="link"
                    data-offer=""
                    onClick={() =>
                      ask(
                        "I inherited a house and want to leave some things behind.",
                      )
                    }
                  >
                    Request a call about cleanup
                  </button>
                  <button
                    className="link listlink"
                    onClick={() => open("list")}
                  >
                    Make a private keep-or-leave list
                  </button>
                  <p><a className="link" href={url("/sell-house-probate-spokane")}> Who can sign if the estate is in probate?</a></p>
                </div>
              </details>
              <details onToggle={toggle} id="repairs">
                <summary>
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="m2 11 10-9 10 9M5 9v12h14V9m-10 12v-7h6v7" />
                  </svg>
                  The house needs work.
                </summary>
                <div>
                  <p>
                    You don’t need a contractor’s estimate to call us. If you’re
                    comparing offers, ask each buyer which repairs they already
                    counted and what could still change after a visit.
                  </p>
                  <div className="options">
                    <a className="link" href="#compare">
                      Questions to ask about repairs
                    </a>
                    <a className="link" href={url("/sell/as-is")}>What can I leave in the house?</a>
                    <button
                      className="link"
                      data-offer=""
                      onClick={() => ask("My house needs repairs.")}
                    >
                      Request a call about repairs
                    </button>
                  </div>
                </div>
              </details>
              <details onToggle={toggle} id="rental">
                <summary>
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M20 4a6 6 0 0 1-6.5 9.8L6 21H3v-4l2-2h3v-3l2.2-2.2A6 6 0 0 1 20 4Z" />
                    <circle cx="16.5" cy="7.5" r="1.2" />
                  </svg>
                  I have a tenant in the house.
                </summary>
                <div>
                  <p>
                    Start by phone with the lease and what you know about the
                    house. A call doesn’t schedule a visit. Talk with Logan
                    about who will give your tenant notice and agree on a time
                    before anyone goes over.
                  </p>
                  <button
                    className="link"
                    data-offer=""
                    onClick={() => ask("I have a tenant in the house.")}
                  >
                    Request a call about my rental
                  </button>
                  <p><a className="link" href={url("/sell/landlord")}> How a visit works with tenants in place</a></p>
                </div>
              </details>
            </div>
          </div>
        </section>
        <Sales
          media={media}
          gallery={() => openPhoto(2)}
          onAsk={() => ask("I’d like to know who would buy my house.")}
        />
        <section className="stone" id="compare" aria-labelledby="compare-title">
          <div className="wrap split section">
            <div className="words">
              <p className="kicker">Compare your options</p>
              <h2 id="compare-title">What could change before closing?</h2>
              <p>
                The asking price is only the start. A buyer might offer less,
                ask for help with closing costs or come back after inspection
                about a roof you thought you’d already accounted for.
              </p>
              <p>
                A direct offer deserves the same scrutiny. Ask Logan what could
                change the price, who will pay for unfinished work and whether
                the closing date depends on someone else.
              </p>
              <p>
                Once you have written offers, ask the closing office for a
                separate estimate for each one. Have it updated if the price,
                repairs or closing date changes.{" "}
                <a className="link" href={url("/cash-home-buyers-spokane")}>Check a Spokane cash buyer’s terms</a>
              </p>
              <button className="primary" data-offer="" onClick={() => ask()}>
                Request a cash offer
                <svg aria-hidden="true">
                  <use href="#arrow" />
                </svg>
              </button>
            </div>
            <SellerQuestions />
          </div>
        </section>
        <section className="dark closing" id="availability">
          <div className="wrap split">
            <div>
              <h2>When can we talk?</h2>
              <CallHours />
              <p>
                Leave a good time to reach you. We’ll ask about the work the
                house needs and when you’d like to move.
              </p>
              <div className="options">
                <a
                  className="link"
                  href={SITE.profiles.googleBusiness}
                  target="_blank"
                  rel="noreferrer"
                >
                  Our Google reviews ↗
                </a>
                <a
                  className="link"
                  href={SITE.profiles.bbbBusiness}
                  target="_blank"
                  rel="noreferrer"
                >
                  Our BBB profile ↗
                </a>
              </div>
            </div>
            <div className="buttons">
              <button className="primary" data-offer="" onClick={() => ask()}>
                Request a cash offer
                <svg aria-hidden="true">
                  <use href="#arrow" />
                </svg>
              </button>
              {call(phone)}
            </div>
          </div>
        </section>
        <section className="wrap paths" id="guides">
          <h2>Where’s the house?</h2>
          <p>
            Find your area or start with{" "}
            <a href={url("/sell/as-is")}>what you can leave behind</a>.
          </p>
          <div className="guides">
            {groups.map(([heading, paths]) => (
              <details key={heading}>
                <summary>{heading}</summary>
                <div>
                  {paths.map(([path, label]) => (
                    <a key={path} href={url(path)}>
                      {label}
                    </a>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <div>
            <strong>Dominion Homes</strong>
            <br />
            303 E Pacific Ave, Suite A<br />
            Spokane, WA 99202
          </div>
          <div>
            Dominion Group LLC does business as Dominion Homes.
            <br />
            We’re real estate investors. We don’t represent you as an agent or
            broker.
            <br />
            <a href={url("/privacy")}>Privacy</a> ·{" "}
            <a href={url("/terms")}>Terms</a> ·{" "}
            <a href={url("/about")}>About us</a> ·{" "}
            <a href={url("/sell")}>Get an offer</a>
          </div>
          <div>
            <a href="#top">Back to top ↑</a>
            {preview && (
              <>
                <br />
                Private preview
                <br />
                Calls and forms are off.
              </>
            )}
          </div>
        </div>
      </footer>
      <dialog
        ref={panel}
        id="panel"
        aria-labelledby="dialogTitle"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClose={() => {
          update(empty);
          warn("");
        }}
      >
        <div className="panel-head">
          <span>
            {preview ? "Private preview · Nothing is sent" : "Dominion Homes"}
          </span>
          <button
            className="close"
            aria-label="Close"
            disabled={sending}
            onClick={close}
          >
            <svg aria-hidden="true">
              <use href="#cross" />
            </svg>
          </button>
        </div>
        <div id="content">
          {preview && (stage === "house" || stage === "contact") && (
            <p className="sample">
              Private preview · Use sample details only. Nothing is sent.
            </p>
          )}
          {(stage === "house" || stage === "contact") && (
            <p className="step">Step {stage === "house" ? 1 : 2} of 2</p>
          )}
          <h2
            id="dialogTitle"
            className={stage === "list" ? "visuallyHidden" : ""}
            tabIndex={-1}
          >
            {title[stage]}
          </h2>
          {stage === "list" && (
            <HouseList
              onAsk={() => ask("I’d like to discuss what I can leave behind.")}
            />
          )}
          {stage === "about" && (
            <>
              <div className="profile">
                {portrait}
                <p>
                  <strong>Logan Anyan and Adam DesJardin</strong> own Dominion
                  Group LLC. You’ll see us here as Dominion Homes.
                </p>
              </div>
              <p>
                We work with sellers in Spokane County and Kootenai County.
                Logan usually takes your first call. Adam and Logan have worked
                together on offers and closing dates. Sometimes we close
                ourselves. Other times another investor takes our place and pays
                us a fee.
              </p>
              <p>
                <a className="link" href={url("/about")}>
                  More about Dominion Homes →
                </a>
              </p>
              <p>
                <strong>Our Spokane office</strong>
                <br />
                303 E Pacific Ave, Suite A<br />
                Spokane, WA 99202
              </p>
              <div className="links">
                <a
                  className="link"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={SITE.profiles.googleBusiness}
                >
                  All Google reviews ↗
                </a>
                <a
                  className="link"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={SITE.profiles.bbbBusiness}
                >
                  Our Better Business Bureau profile ↗
                </a>
                <button
                  className="link"
                  id="aboutStory"
                  onClick={() => {
                    close();
                    location.hash = "story";
                    document.getElementById("story")?.scrollIntoView();
                    document
                      .querySelector<HTMLButtonElement>(".room")
                      ?.focus({ preventScroll: true });
                  }}
                >
                  See how the Spokane sale worked ↓
                </button>
              </div>
            </>
          )}
          {stage === "call" && (
            <>
              <p className="large">{number}</p>
              <p>
                Ask for Logan. You can start with a question before sharing an
                address. If you get voicemail leave your number and a good time
                to call.
              </p>
              <CallHours />
              <p className="note">
                Calls are off in this preview. No call was placed.
              </p>
              <button className="link" id="instead" onClick={() => ask()}>
                Request a call about an offer
              </button>
            </>
          )}
          {stage === "house" && (
            <form key="house" method="post" onSubmit={next} autoComplete="off">
              <p>
                We may buy your house or another investor may pay us a fee to
                take our place. Next, leave your name and number for Logan.
                Texts are optional.
              </p>
              <label>
                Property address with city and state
                <input
                  id="addr"
                  autoComplete={preview ? "off" : "street-address"}
                  value={seller.addr}
                  onChange={(e) => change("addr", e.target.value)}
                  required
                  minLength={6}
                  maxLength={140}
                  placeholder="Street, city, WA or ID"
                />
              </label>
              <label>
                What matters most to you? <span>Optional</span>
                <textarea
                  id="need"
                  rows={2}
                  maxLength={330}
                  placeholder="I need time to move."
                  value={seller.need}
                  onChange={(e) => change("need", e.target.value)}
                />
              </label>
              {error && <p role="alert">{error}</p>}
              <div className="buttons">
                <button className="primary">
                  Continue{" "}
                  <svg aria-hidden="true">
                    <use href="#arrow" />
                  </svg>
                </button>
              </div>
              <p className="hint">
                Prefer to talk first? {call(phone, "link")}
              </p>
            </form>
          )}
          {stage === "contact" && (
            <form
              key="contact"
              method="post"
              onSubmit={next}
              autoComplete={preview ? "off" : "on"}
            >
              <p id="summary">{seller.addr}</p>
              <CallHours />
              <label>
                Your name
                <input
                  id="name"
                  autoComplete={preview ? "off" : "name"}
                  required
                  maxLength={75}
                  value={seller.name}
                  onChange={(e) => change("name", e.target.value)}
                />
              </label>
              <label>
                Phone number
                <input
                  id="tel"
                  autoComplete={preview ? "off" : "tel"}
                  required
                  type="tel"
                  inputMode="tel"
                  maxLength={24}
                  value={seller.tel}
                  onChange={(e) => change("tel", e.target.value)}
                />
              </label>
              <label>
                Best time to call <span>Optional</span>
                <input
                  id="when"
                  maxLength={75}
                  placeholder="Weekdays after 3"
                  value={seller.when}
                  onChange={(e) => change("when", e.target.value)}
                />
              </label>
              <details className="more-contact">
                <summary><span>Timing, house condition and email <small>Optional</small></span></summary>
                <label>
                  When would you like to sell?
                  <select id="timeline" value={seller.timeline} onChange={(e) => change("timeline", e.target.value)}>
                    <option value="">Choose a timeframe</option>
                    <option value="ASAP">As soon as possible</option>
                    <option value="2-4 weeks">In 2 to 4 weeks</option>
                    <option value="1-3 months">In 1 to 3 months</option>
                    <option>Just exploring</option>
                  </select>
                </label>
                <label>
                  How much work does the house need?
                  <select id="condition" value={seller.condition} onChange={(e) => change("condition", e.target.value)}>
                    <option value="">Choose a condition</option>
                    <option>Great shape</option><option>Minor repairs</option>
                    <option>Needs work</option><option>Major issues</option>
                  </select>
                </label>
                <label>
                  Email for follow-up
                  <input id="callback-email" type="email" autoComplete="email" maxLength={254}
                    value={seller.email} onChange={(e) => change("email", e.target.value)}
                    onInvalid={(e) => { e.currentTarget.closest("details")?.setAttribute("open", ""); }} />
                </label>
              </details>
              <input
                hidden
                aria-hidden="true"
                tabIndex={-1}
                name="website"
                autoComplete="off"
                value={seller.trap}
                onChange={(e) => change("trap", e.target.value)}
              />
              <details className="sms">
                <summary>
                  Optional text updates{seller.sms ? " · Selected" : ""}
                </summary>
                <p>{SMS_CTA_DISCLOSURE}</p>
                <label>
                  <input
                    id="sms"
                    type="checkbox"
                    checked={seller.sms}
                    onChange={(e) => change("sms", e.target.checked)}
                  />
                  {SMS_CONSENT_TEXT}
                </label>
              </details>
              <p className="hint">
                {seller.sms
                  ? "You’re asking for a call and text updates."
                  : "You’re asking for a call only. Text updates are off."}{" "}
                You decide whether to sell.
              </p>
              {error && <p role="alert">{error}</p>}
              <div className="buttons">
                <button className="primary" disabled={sending}>
                  {sending ? "Sending…" : "Request my call"}
                </button>
                <button
                  id="prev"
                  type="button"
                  className="link"
                  disabled={sending}
                  onClick={() => {
                    warn("");
                    go("house");
                    if (panel.current) panel.current.scrollTop = 0;
                    requestAnimationFrame(() =>
                      document.getElementById("addr")?.focus(),
                    );
                  }}
                >
                  Back
                </button>
              </div>
              <p className="hint">
                <a
                  className="smallink"
                  href={url("/privacy#sms-terms")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Privacy
                </a>{" "}
                ·{" "}
                <a
                  className="smallink"
                  href={url("/terms")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Terms
                </a>
              </p>
            </form>
          )}
          {stage === "done" && (
            <>
              {preview && (
                <p>
                  <strong>No request was sent.</strong> This is a private
                  preview.
                </p>
              )}
              <CallPreference {...preference} />
              <p>
                Logan usually returns calls Monday through Saturday between 7 am
                and 8 pm Pacific. Sunday hours are limited. We’ll ask about the
                house and when you’d like to move. A call request doesn’t
                schedule a visit.
              </p>
              <div className="buttons">
                <button id="done" className="primary" onClick={close}>
                  Back to the page
                </button>
              </div>
            </>
          )}
          {stage === "uncertain" && (
            <>
              <p>
                Your request may have gone through. Please call us to check
                before sending it again.
              </p>
              <div className="buttons">{call(phone)}</div>
            </>
          )}
        </div>
      </dialog>
      <dialog
        ref={zoom}
        id="zoom"
        aria-label="Home photos before repairs"
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
            photo(pos + (e.key === "ArrowLeft" ? -1 : 1));
          }
        }}
      >
        <button
          className="close"
          onClick={() => zoom.current?.close()}
          aria-label="Close photos"
        >
          <svg aria-hidden="true">
            <use href="#cross" />
          </svg>
        </button>
        {enlarged && (
          <img
            src={src(photos[pos][0])}
            alt={photos[pos][1]}
            onTouchStart={begin}
            onTouchEnd={end}
            loading="lazy"
          />
        )}
        <div className="photo-tools">
          <button onClick={arrow} data-dir="-1" aria-label="Previous photo">
            <svg aria-hidden="true">
              <use href="#arrow" />
            </svg>
          </button>
          <span aria-live="polite">
            {pos + 1} of {photos.length} · {photos[pos][2]}
          </span>
          <button onClick={arrow} data-dir="1" aria-label="Next photo">
            <svg aria-hidden="true">
              <use href="#arrow" />
            </svg>
          </button>
        </div>
      </dialog>
    </div>
  );
}
