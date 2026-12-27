import { SITE } from "@/lib/constants";

export interface SellerSeoPage {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  directAnswer: string;
  proofAngle: string;
  source: { label: string; href: string };
  stepsTitle: string;
  steps: Array<{
    title: string;
    body: string;
  }>;
  faqs: Array<{
    q: string;
    a: string;
  }>;
  related: Array<{
    label: string;
    href: string;
  }>;
}

export const SELLER_SEO_LAST_UPDATED = "2026-12-27" as const;

export const SELLER_SEO_PAGES: SellerSeoPage[] = [
  {
    slug: "sell-my-house-fast-spokane",
    title: "How fast can I sell my Spokane house?",
    metaTitle: "Sell My House Fast in Spokane | Cash Offer Timing",
    description:
      "Need the money Friday but the keys through Monday? Ask Logan about a Spokane cash offer and check what could delay your move.",
    h1: "How fast can I sell my Spokane house?",
    intro:
      "Tell Logan when you need the money and when you can hand over the keys. Those can be two different days.",
    directAnswer:
      "Dominion Homes considers Spokane houses as they sit. How soon you can close depends on the buyer’s funds and the title work. Ask what still has to happen before you book a truck.",
    eyebrow: "If you need the money Friday",
    proofAngle:
      "Suppose the movers can’t come until Monday. Ask the buyer if you can keep the keys through the weekend. Have the closing office confirm whether it would hold back any payment until you move out.",
    source: {
      label: "Look up your Spokane County parcel",
      href: "https://cp.spokanecounty.gov/SCOUT/propertyinformation/Default.aspx",
    },
    stepsTitle: "Three dates to put on one calendar",
    steps: [
      {
        title: "When can the buyer still walk away?",
        body: "Ask for proof of funds and the last day the buyer can inspect or cancel. Find out whether a second investor still needs to see the house.",
      },
      {
        title: "When can you use the money?",
        body: "Check with the closing office before putting down a deposit on your next place. Ask whether signing and receiving the money will happen on the same day.",
      },
      {
        title: "When does the house need to be empty?",
        body: "Ask for a date and time in writing. Include the garage and the shed. If you need a few days after closing ask what that would cost.",
      },
    ],
    faqs: [
      {
        q: "Can Dominion guarantee my moving date?",
        a: "We can’t promise a date on the first call. Ask Logan if Dominion can fund this purchase directly. If the sale depends on another buyer and they back out the date could change.",
      },
      {
        q: "What could hold up the title work?",
        a: "A detached garage may sit on a second lot. Look up both parcel numbers and ask the title company which lots the sale includes.",
      },
      {
        q: "What if there’s no time to clean?",
        a: "Tell Logan what you’d leave. Ask for an offer that spells out what the buyer will take and who pays for hauling.",
      },
    ],
    related: [
      {
        label: "Compare Spokane cash buyers",
        href: "/cash-home-buyers-spokane",
      },
      {
        label: "Check the property tax balance",
        href: "/sell-house-with-back-taxes-spokane",
      },
      {
        label: "Decide what to leave behind",
        href: "/sell/as-is#walkthrough",
      },
      {
        label: "Houses we consider",
        href: "/we-buy-houses-spokane",
      },
    ],
  },
  {
    slug: "cash-home-buyers-spokane",
    title: "How to compare Spokane cash buyers",
    metaTitle: "Cash Home Buyers in Spokane | Compare Offers",
    description:
      "Compare cash offers on a Spokane house. See two local sales with different buyers at closing and ask who pays for cleanup if the buyer changes.",
    h1: "How to compare Spokane cash buyers",
    intro:
      "You can call Logan at Dominion Homes before you share your address. Start with the neighborhood and the question you want answered.",
    directAnswer:
      "Before you choose a buyer, ask to see proof of funds. If the name differs from the company on the offer, ask who will pay for the house and who is responsible if the sale falls through.",
    eyebrow: "Two Spokane sales",
    proofAngle:
      "In May 2026 another investor bought the Spokane house and paid us a fee. We bought the second house ourselves. On October 15 the deed recorded in our company’s name.",
    source: {
      label: "Check nearby Spokane County sales",
      href: "https://cp.spokanecounty.gov/SCOUT/propertyinformation/SalesSearch.aspx",
    },
    stepsTitle: "Three questions to ask before you choose",
    steps: [
      {
        title: "Have you seen enough to stand by this price?",
        body: "Ask which repairs the buyer has already counted. Have them show you the last day they can inspect again or cancel. Check what could change the price.",
      },
      {
        title: "What if the other investor backs out?",
        body: "At Dominion we’d try to buy the house ourselves or find another buyer. That could change your closing date. Ask Logan how the deposit works before you count on it.",
      },
      {
        title: "When do I get paid and when do you need the keys?",
        body: "Check the payment date with the closing company. Will you have the money in time to pay for your next place? Get both dates in writing.",
      },
    ],
    faqs: [
      {
        q: "How can I check a cash buyer?",
        a: "Get the buyer’s full company name and the name of the closing company. Look up the closing company’s number yourself. Call to confirm who’s handling the sale.",
      },
      {
        q: "Does an assignment come out of my price?",
        a: "An assignment means another investor takes the buyer’s place. In our May Spokane sale that investor paid Dominion separately. Ask to see your own price and any deductions in writing.",
      },
      {
        q: "What should I ask a listing agent?",
        a: "Ask which repairs can wait and what the agent charges. Find out how showings would work while you still live there.",
      },
    ],
    related: [
      {
        label: "Plan a Spokane closing date",
        href: "/sell-my-house-fast-spokane",
      },
      {
        label: "How we estimate an offer",
        href: "/how-we-calculate-cash-offers-spokane-cda",
      },
      {
        label: "Meet Logan and Adam",
        href: "/about",
      },
      {
        label: "Decide what to leave behind",
        href: "/sell/as-is#walkthrough",
      },
    ],
  },
  {
    slug: "we-buy-houses-spokane",
    title: "Which Spokane houses will we consider?",
    metaTitle: "Spokane Houses We Consider | Repairs and Rentals",
    description:
      "Find out what to tell Logan about an unfinished kitchen or a rental with tenants before spending money on repairs.",
    h1: "Which Spokane houses will we consider?",
    intro:
      "Dominion Homes considers Spokane houses with unfinished work and belongings still inside. You can also ask about an occupied rental.",
    directAnswer:
      "Start with the room you’d least like to show someone. Tell Logan what happened there and what you’d prefer to leave alone.",
    eyebrow: "An unfinished kitchen in Spokane",
    proofAngle:
      "In a May 2026 sale the walls were still open when the owner agreed on a price. Another investor took our place as buyer. You can see the room before repairs.",
    source: {
      label: "Check recent permits in the city of Spokane",
      href: "https://my.spokanecity.org/opendata/gis/permits/",
    },
    stepsTitle: "What to mention on a call",
    steps: [
      {
        title: "What still needs attention",
        body: "A water stain might be old or the roof might still leak. Say what you know. It’s fine to say you haven’t been in the attic.",
      },
      {
        title: "What you want to take",
        body: "A freezer can stay while the tools go with you. Ask for those details in the offer before you hire a hauler.",
      },
      {
        title: "Who lives there",
        body: "If someone rents the house explain how visits need to be arranged before anyone plans a walkthrough.",
      },
    ],
    faqs: [
      {
        q: "Do I need an estimate from a contractor?",
        a: "You can call without one. If you already have a quote ask the buyer which parts of the work are in their estimate.",
      },
      {
        q: "What if the house could sell as it sits?",
        a: "Ask an agent about listing in its current condition. Find out what a buyer may still want inspected before closing.",
      },
      {
        q: "Do you consider houses outside Spokane city limits?",
        a: "Yes. We consider homes in Spokane County and Kootenai County in North Idaho.",
      },
    ],
    related: [
      {
        label: "See the unfinished kitchen",
        href: "/sell/as-is#unfinished",
      },
      {
        label: "Plan a visit to a rental",
        href: "/sell-rental-property-spokane",
      },
      {
        label: "Sort out an inherited house",
        href: "/sell/inherited",
      },
      {
        label: "Find your area",
        href: "/neighborhoods",
      },
    ],
  },
  {
    slug: "sell-my-house-fast-coeur-d-alene",
    title: "Selling on a deadline in Coeur d’Alene",
    metaTitle: "Sell a House Fast in Coeur d’Alene, ID",
    description:
      "Selling a Coeur d’Alene house with a leaking roof or a full garage? Ask Logan about an as-is offer, what you can leave and whether you need to travel.",
    h1: "Selling on a deadline in Coeur d’Alene",
    intro:
      "You can ask Dominion Homes for an as-is offer on a Coeur d’Alene house before you fix the roof or clean out the garage.",
    directAnswer:
      "Tell Logan what needs work and when you need the money. Already moved away? Ask who needs to get inside before you book a trip back.",
    eyebrow: "Before driving back to town",
    proofAngle:
      "Is the house inside Coeur d’Alene? Choose “Search by Address” on the city’s permit page. Enter just the house number and pick the street. Ask the buyer who would finish any open project and pay for it.",
    source: {
      label: "Search Coeur d’Alene permits",
      href: "https://building.cdaid.org/Permit/Search.aspx",
    },
    stepsTitle: "One trip or two?",
    steps: [
      {
        title: "Decide what needs to come with you",
        body: "Use photos you already have. Mark what you want shipped and what you’d like to leave. Ask who can meet the mover while you’re away.",
      },
      {
        title: "Check who needs access",
        body: "Ask whether another investor will need a second visit. See if everyone can walk through on the same day while someone you trust is there.",
      },
      {
        title: "Confirm how you can sign",
        body: "Ask the closing company if you can sign where you live. Check when the signed papers need to arrive and whether you’ll need overnight mail.",
      },
    ],
    faqs: [
      {
        q: "What if the roof leaks and the garage is still full?",
        a: "Tell Logan where you’ve seen water and what you want to leave. If you already have a repair bid, mention it. Before you hire a roofer or rent a dumpster, ask which costs the offer covers. Get the cleanup agreement in writing.",
      },
      {
        q: "How can I check the offer from out of town?",
        a: "Ask Logan which nearby Kootenai County sales he used. Were those houses already remodeled? Ask how he accounted for the work yours still needs.",
      },
      {
        q: "Are the two purchases shown here in Idaho?",
        a: "Both are in Spokane County in Washington. They show two ways a sale can close. They don’t tell you what your Idaho house is worth.",
      },
      {
        q: "Should I list in Coeur d’Alene instead?",
        a: "Ask a local agent how showings would work while you are away. Find out who could arrange access and whether you’d need to travel back.",
      },
    ],
    related: [
      {
        label: "Moving from Post Falls",
        href: "/neighborhoods/post-falls",
      },
      {
        label: "Already left Coeur d’Alene",
        href: "/neighborhoods/coeur-d-alene",
      },
      {
        label: "Keeping equipment in Hayden",
        href: "/neighborhoods/hayden",
      },
      {
        label: "Acreage in Rathdrum",
        href: "/neighborhoods/rathdrum",
      },
      {
        label: "How we estimate an offer",
        href: "/how-we-calculate-cash-offers-spokane-cda",
      },
    ],
  },
  {
    slug: "sell-house-probate-spokane",
    title: "Selling a probate house in Spokane",
    metaTitle: "Selling a House in Probate in Spokane, WA",
    description:
      "Ask who can sign for the estate and which court records the title company needs. Find Spokane County copy instructions and discuss an offer before cleanup.",
    h1: "Can I sell a house in probate in Spokane?",
    intro:
      "Start with the estate attorney. Ask who can sign for the estate and whether anything needs to happen in court first.",
    directAnswer:
      "If you live out of state, call Logan at Dominion Homes before you fly to Spokane. You can talk about the house with the garage still full, even if you don’t have the keys yet.",
    eyebrow: "You may be able to skip a trip",
    proofAngle:
      "You can request copies from Spokane County Superior Court by mail. Get the exact document name from the title company and check whether it needs a certified copy. The clerk can confirm the fee and what to include with your request.",
    source: {
      label: "Spokane County clerk’s copy instructions",
      href: "https://www.spokanecounty.gov/1917/Obtaining-Copies-of-Documents",
    },
    stepsTitle: "Before you travel to Spokane",
    steps: [
      {
        title: "Find out who needs to be there",
        body: "Write down who can sign for the estate and who has the keys. They might be different people. Ask Logan who needs to meet him at the house.",
      },
      {
        title: "Check what you can do from home",
        body: "Ask the title company what paperwork it already has and what’s missing. Find out if you can sign where you live before you book a flight.",
      },
      {
        title: "Set aside what the family wants",
        body: "Ask someone at the house to photograph each room. Mark what to keep and agree on a pickup date. Get the buyer’s cleanup plans and costs in writing before you sign.",
      },
    ],
    faqs: [
      {
        q: "What can I ask before I fly in?",
        a: "Try this with Logan. “My family inherited a house in Spokane. My sister has the keys. Can you meet her there if the estate agrees? What would you need me there for?” Check separately with the title company about signing from home.",
      },
      {
        q: "Does receiving the tax bill mean I can sign?",
        a: "Don’t rely on a mailing address to answer that. Check with the estate attorney and title company before you sign anything.",
      },
      {
        q: "What if we haven’t opened probate?",
        a: "Ask a Washington estate attorney what applies to the property. A buyer can discuss condition and price without deciding whether probate is needed.",
      },
      {
        q: "Can we leave the garage full?",
        a: "Tell the buyer which items you plan to take. Ask if the price includes hauling away the rest. Include the shed if that needs clearing too.",
      },
    ],
    related: [
      {
        label: "Plan one Saturday at the house",
        href: "/stories/spokane-valley-inherited-rambler",
      },
      {
        label: "Decide what to leave behind",
        href: "/sell/as-is#walkthrough",
      },
      {
        label: "Check the property tax balance",
        href: "/sell-house-with-back-taxes-spokane",
      },
      {
        label: "Plan a Spokane closing date",
        href: "/sell-my-house-fast-spokane",
      },
    ],
  },
  {
    slug: "sell-house-with-back-taxes-spokane",
    title: "Selling a Spokane house with back taxes",
    metaTitle: "Can I Sell a Spokane House With Back Taxes?",
    description:
      "Check a Spokane County property tax deadline and ask the closing company for the balance before relying on an offer.",
    h1: "Selling a Spokane house with back taxes",
    intro:
      "You can ask for an offer before catching up on Spokane County property taxes. Ask the closing company how it would handle the unpaid balance.",
    directAnswer:
      "If you have a tax foreclosure notice contact the Spokane County Treasurer now to confirm the deadline. Don’t count on a buyer’s offer to change it.",
    eyebrow: "Why the old bill can be short",
    proofAngle:
      "Spokane County lists interest and other costs that can add to the tax balance during foreclosure. Ask the Treasurer for the amount due for the date you’re considering.",
    source: {
      label: "Spokane County Treasurer’s foreclosure information",
      href: "https://www.spokanecounty.gov/804/ForeclosureDistraint",
    },
    stepsTitle: "Which tax details need checking?",
    steps: [
      {
        title: "Check the parcel",
        body: "Match the property number on the notice to the land included in the offer. A second lot may have a separate bill.",
      },
      {
        title: "Confirm the balance",
        body: "Ask the closing company which tax years are unpaid and whether any recent payments still need to be recorded.",
      },
      {
        title: "Look for double counting",
        body: "If the buyer has included a charge in the offer ask why the same item appears again on the closing paperwork.",
      },
    ],
    faqs: [
      {
        q: "Can back taxes come out of the sale?",
        a: "Ask the closing company if it can pay overdue taxes at closing and what it needs from the Treasurer.",
      },
      {
        q: "What if the taxes can’t be paid at closing?",
        a: "Ask the closing company what would still need to be paid. Compare another offer or a listing if the deadline allows.",
      },
      {
        q: "Can I ask about a price without sharing my tax bill?",
        a: "Yes. You can describe the house and the date on the notice to Logan over the phone.",
      },
    ],
    related: [
      {
        label: "Plan a Spokane closing date",
        href: "/sell-my-house-fast-spokane",
      },
      {
        label: "Compare Spokane cash buyers",
        href: "/cash-home-buyers-spokane",
      },
      {
        label: "Selling an estate property",
        href: "/sell-house-probate-spokane",
      },
    ],
  },
  {
    slug: "sell-rental-property-spokane",
    title: "Selling a Spokane rental with tenants",
    metaTitle: "Selling a Spokane Rental With Tenants",
    description:
      "Discuss an occupied Spokane rental before arranging a visit. Compare selling with the tenant in place against waiting for a vacancy.",
    h1: "Selling a Spokane rental with tenants",
    intro:
      "You can talk with Logan about a Spokane rental while the tenant still lives there. A call doesn’t schedule a visit.",
    directAnswer:
      "Start with the lease dates and what needs work. Tell Logan who coordinates access. Agree on the plan with your tenant before anyone heads over.",
    eyebrow: "Before asking for a visit",
    proofAngle:
      "Washington has rules for entry into a rental. A showing and a repair visit can have different notice requirements. Check which applies before proposing a time.",
    source: {
      label: "Washington’s rental entry rules",
      href: "https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.150",
    },
    stepsTitle: "If you’d like the tenant to stay",
    steps: [
      {
        title: "State that first",
        body: "Ask whether the price assumes the house will be empty. A vacancy condition could change the entire decision.",
      },
      {
        title: "Compare the cost of waiting",
        body: "Estimate rent you expect to collect and the bills you’ll keep paying. Include lost rent during repairs and the time it could take to sell.",
      },
      {
        title: "Plan the handoff",
        body: "Ask how rent and deposits would be handled. Agree on who will tell the tenant where to send the next payment and whom to call for repairs.",
      },
    ],
    faqs: [
      {
        q: "Do I need to share the tenant’s phone number to start?",
        a: "No. Describe the lease and any work you know about. Leave names and personal contact details out of the first conversation.",
      },
      {
        q: "Can we discuss repairs without a walkthrough?",
        a: "Start with a description or an existing estimate. Ask what the buyer would still need to see before relying on a price.",
      },
      {
        q: "What if the rent is behind?",
        a: "Separate the amount due from what you actually received. Use what you expect to collect when comparing the cost of waiting.",
      },
    ],
    related: [
      {
        label: "Other options for landlords",
        href: "/sell/landlord",
      },
      {
        label: "Timing a Cheney lease",
        href: "/neighborhoods/cheney",
      },
      {
        label: "How we estimate an offer",
        href: "/how-we-calculate-cash-offers-spokane-cda",
      },
      {
        label: "Plan a Spokane closing date",
        href: "/sell-my-house-fast-spokane",
      },
    ],
  },
];

export function getSellerSeoPage(slug: string) {
  return SELLER_SEO_PAGES.find((page) => page.slug === slug) ?? null;
}

export function getSellerSeoUrl(slug: string) {
  return `${SITE.url}/${slug}`;
}

export function getSellerSeoServiceAreas(page: SellerSeoPage) {
  if (page.slug === "sell-my-house-fast-coeur-d-alene") {
    return [
      { "@type": "City", name: "Coeur d'Alene, ID" },
      { "@type": "City", name: "Post Falls, ID" },
      { "@type": "City", name: "Hayden, ID" },
      { "@type": "City", name: "Rathdrum, ID" },
      { "@type": "AdministrativeArea", name: "Kootenai County, ID" },
    ] as const;
  }

  return [
    { "@type": "City", name: "Spokane, WA" },
    { "@type": "City", name: "Spokane Valley, WA" },
    { "@type": "AdministrativeArea", name: "Spokane County, WA" },
  ] as const;
}

export function getSellerSeoUpdateScope(page: SellerSeoPage) {
  return page.slug === "sell-my-house-fast-coeur-d-alene"
    ? "Coeur d'Alene and Kootenai County sellers"
    : "Spokane County sellers";
}

export const sellerBusinessSummary = `Logan Anyan and Adam DesJardin own Dominion Group LLC doing business as Dominion Homes in Spokane. Dominion considers as-is offers in Spokane County in Washington and Kootenai County in Idaho. Logan handles seller calls and walkthroughs. He usually returns calls Monday through Saturday from 7 am to 8 pm Pacific. Sunday availability is limited.
Dominion may buy the house or assign the agreement to another investor who pays Dominion a fee. The final buyer may be unknown when the seller signs. Timing depends on funding and title work as well as the agreed moving arrangements.
Both examples at ${SITE.url}/#story are from Spokane County in Washington. Another investor took Dominion’s place in May 2026. A deed recorded in Dominion Group LLC’s name on October 15 of that year. Neither example establishes a future price or closing date.
Office: ${SITE.address.street}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}
Office hours are Monday through Friday, 8 am to 5 pm Pacific. Logan usually returns calls Monday through Saturday between 7 am and 8 pm Pacific. Sunday availability is limited.
Phone: ${SITE.phone}
About the owners: ${SITE.url}/about
Google Business Profile: ${SITE.profiles.googleBusiness}
BBB Business Profile: ${SITE.profiles.bbbBusiness}`;

export const sellerReadingList = [
  ["Questions to ask before listing or taking an offer", "/#compare"],
  [
    "What goes into an investor offer",
    "/how-we-calculate-cash-offers-spokane-cda",
  ],
  ["Repairs and cleanup", "/sell/as-is"],
  ["Inherited houses", "/sell/inherited"],
  ["Rental property options", "/sell/landlord"],
  ["Areas served and local records", "/neighborhoods"],
  ["How a sale works", "/how-we-work"],
  ["Seller guide", "/sell/guide"],
  ["Ways to sell", "/sell"],
]
  .map(([label, path]) => `- [${label}](${SITE.url}${path})`)
  .join("\n");
