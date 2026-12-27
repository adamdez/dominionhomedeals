// src/lib/constants.ts

export const SITE = {
  name: "Dominion Homes",
  legalName: "Dominion Group LLC d/b/a Dominion Homes",
  taxLegalName: "DOMINION GROUP LLC",
  tradeName: "Dominion Homes",
  tagline: "Spokane and North Idaho · As-is offers",
  description:
    "As-is offers in Spokane and North Idaho. Dominion may close or assign the agreement to an investor who pays Dominion a fee.",
  url: "https://www.dominionhomedeals.com",
  phone: "509-822-5460",
  email: "leads@dominionhomedeals.com",
  adminEmail: "admin@dominionhomedeals.com",
  /** Physical office. Public NAP - must match the Google Business Profile exactly. */
  address: {
    street: "303 E Pacific Ave, Suite A",
    city: "Spokane",
    state: "WA",
    zip: "99202",
  },
  /** Legal mailing address used in Privacy Policy and Terms. */
  mailingAddress: {
    street: "PO Box 337",
    city: "Mead",
    state: "WA",
    zip: "99021",
  },
  serviceArea: "Spokane County, WA and Kootenai County, ID",
  profiles: {
    googleBusiness: "https://www.google.com/maps?cid=5032019384215942012",
    /** Official "Ask for reviews" link from the Dominion Homes Google Business Profile. */
    googleReview: "https://g.page/r/CXwzEhv4UtVFEBM/review",
    bbbBusiness:
      "https://www.bbb.org/us/wa/spokane/profile/real-estate/dominion-group-llc-1296-1000200797",
    bbbStandards: "https://www.bbb.org/all/bbb-accreditation-standards",
  },
  trust: {
    /** Confirmed by BBB approval email received August 19, 2026. */
    bbbAccredited: true,
    bbbAccreditedSince: "2026-08-19",
  },
  // Add profile URLs here once live (Facebook, etc.)
  // Schema sameAs in layout.tsx reads from this array.
  sameAs: [
    "https://www.google.com/maps?cid=5032019384215942012",
    "https://www.bbb.org/us/wa/spokane/profile/real-estate/dominion-group-llc-1296-1000200797",
  ] as readonly string[],
} as const;

/** Team - real people, real bios, honest */
export const TEAM = [
  {
    name: "Logan Anyan",
    role: "Founder & Owner",
    bio: "Logan Anyan and Adam DesJardin co-own Dominion Group LLC. Logan works directly with sellers across Spokane County and North Idaho from the first call to closing.",
    image: "/images/team/logan.jpg",
    location: "Spokane, WA",
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: "1",
    title: "Tell Logan what’s going on",
    description:
      "Call before you start repairs or rent a dumpster. You can ask a question without giving an address.",
    duration: "First call",
  },
  {
    number: "2",
    title: "Look at what the offer includes",
    description:
      "Ask how the work affects the price. Check who would empty the garage or fix a roof leak and get it in writing.",
    duration: "Offer review",
  },
  {
    number: "3",
    title: "Agree on the dates",
    description:
      "Check who will fund the purchase and what could delay it. Confirm with the closing office when you’ll get paid and when you need to hand over the keys.",
    duration: "Before signing",
  },
] as const;

export const SMS_PROGRAM_MAX_FREQUENCY = "up to 10 messages per month" as const;

export const SMS_CTA_DISCLOSURE =
  "Optional SMS updates are available only if you check the SMS consent box in this form. By opting in, you agree to receive recurring marketing and informational texts from Dominion Homes, operated by Dominion Group LLC, about your property inquiry, including cash-offer follow-ups, appointment scheduling, and transaction status updates. Message frequency varies, up to 10 msgs/month. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not required to receive an offer." as const;

export const SMS_CONSENT_TEXT =
  "I agree to receive recurring marketing and informational text messages from Dominion Homes, operated by Dominion Group LLC, about my property inquiry, including cash offer follow-ups, appointment scheduling, and transaction status updates, at the phone number provided. Messages may be sent using automated technology. Consent is not required to receive an offer. Message frequency varies, up to 10 msgs/month. Message and data rates may apply. Reply STOP to opt out or HELP for help. We do not sell, rent, or share mobile information or SMS opt-in consent with third parties or affiliates for marketing or promotional purposes." as const;

export const SMS_PRIVACY_NON_SHARING_TEXT =
  "No mobile information, including phone numbers, SMS opt-in data, and SMS consent records, will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent are not sold, rented, transferred, or shared with any third parties." as const;

export const TCPA_CONSENT_TEXT =
  "By submitting this form, you consent to receive calls, text messages (SMS/MMS), and emails from Dominion Homes, operated by Dominion Group LLC, at the phone number and email provided, including messages sent using autodialer or automated technology, for the purpose of discussing the sale of your property. Consent is not a condition of purchase. Message frequency varies, up to 10 msgs/month. Message and data rates may apply. Reply STOP to opt out, HELP for help." as const;

/** Situations we help with - for the "We Buy Houses In Any Situation" section */
export const SITUATIONS = [
  { title: "Inherited Property", desc: "Inherited a house you do not want to manage? We can buy it as-is." },
  { title: "Behind on Payments", desc: "Missed payments or foreclosure pressure? We can talk through your options." },
  { title: "Divorce", desc: "Need to sell as part of a divorce? We keep the process simple and clear." },
  { title: "Relocating", desc: "Moving soon? Tell us when you need the money and when you can turn over the keys." },
  { title: "Tired Landlord", desc: "Done with tenants and repairs? We buy rentals as-is." },
  { title: "Needs Major Repairs", desc: "Roof, foundation, cleanup, or old systems? You do not need to fix it first." },
] as const;

/** FAQs for the /sell landing page - seller-focused, honest, actionable */
export const SELL_PAGE_FAQS = [
  {
    q: "How fast can you close?",
    a: "Tell us when you need the money and when you can move. We can discuss timing once we understand the title work and the buyer’s requirements.",
  },
  {
    q: "Do I need to make any repairs first?",
    a: "No. You can ask about a price with the house as it sits. Tell us about the work it needs and what you’d like to leave behind.",
  },
  {
    q: "How does the cash offer work?",
    a: "Start with a call or request one here. We’ll talk about the house and decide together whether to schedule a visit. You can take time to compare any written offer before you decide.",
  },
  {
    q: "Are there any fees or commissions?",
    a: "Dominion doesn’t charge you an agent commission. Another investor may pay us a fee to take our place. Check the written offer for who pays each closing cost. Ask the closing office to show any loan payoffs and other deductions before you count on a final amount.",
  },
  {
    q: "What if my house has tenants in it?",
    a: "We consider rentals with tenants in place. Tell Logan about the lease and who lives there. Ask how a visit would work and whether the buyer needs the property vacant before closing.",
  },
  {
    q: "Will I know who’s buying before I sign?",
    a: "You may not know the final buyer when you sign. Ask whether Dominion plans to buy directly or assign the agreement. Ask what happens to your moving date if another buyer steps away.",
  },
  {
    q: "Who are you, exactly?",
    a: "Logan Anyan and Adam DesJardin own Dominion Group LLC in Spokane. Dominion may close on the house or another investor may take our place and pay us a fee. Call 509-822-5460 to talk through either possibility.",
  },
] as const;
