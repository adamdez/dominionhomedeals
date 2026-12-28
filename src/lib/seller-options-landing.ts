export type SellerOptionsSearchParams = Record<string, string | string[] | undefined>;

type Priority = { title: string; copy: string };

export interface SellerOptionsLanding {
  key: string;
  lane: "urgent" | "options" | "general";
  headline: string;
  introduction: string;
  focusTitle: string;
  focusCopy: string;
  formIntro: string;
  actionLabel: string;
  stickyLabel: string;
  prioritiesHeading: string;
  priorities: readonly Priority[];
  pathOrder: readonly number[];
}

const GENERAL: SellerOptionsLanding = {
  key: "general",
  lane: "general",
  headline: "Should I list my house or take a cash offer?",
  introduction: "Listing may bring a higher price. A cash offer lets you see what we’d pay without asking you to fix anything first.",
  focusTitle: "Selling your house",
  focusCopy: "Logan can explain how the work affects our offer.",
  formIntro: "Request a call from Logan",
  actionLabel: "Request a call from Logan",
  stickyLabel: "Request a call",
  prioritiesHeading: "How a cash offer compares with listing",
  priorities: [],
  pathOrder: [0, 1, 2, 3],
};

const AD_LANDINGS: Record<string, SellerOptionsLanding> = {
  deadline_feasibility_v1: {
    key: "deadline_feasibility_v1",
    lane: "urgent",
    headline: "Can I sell by my deadline without fixing the house?",
    introduction: "Call or text Logan with the date you have in mind. You can leave the repairs unfinished while we check whether the timing works.",
    focusTitle: "Need time to move after closing?",
    focusCopy: "The day you get paid and the day you move out can be different if the buyer agrees. Check both dates with the closing office.",
    formIntro: "Ask Logan about your deadline",
    actionLabel: "Send the property details",
    stickyLabel: "Request a call",
    prioritiesHeading: "What affects your closing date?",
    priorities: [
      { title: "Payment", copy: "The closing office can confirm when the money will be available for your next place." },
      { title: "Access", copy: "We can plan a visit around tenants or a family member who has the key." },
      { title: "Closing", copy: "We’ll need to check who can sign and whether the buyer has funds in time. A delay with either can push the date back." },
    ],
    pathOrder: [2, 0, 1, 3],
  },
  urgent_fast_sale: {
    key: "urgent_fast_sale",
    lane: "urgent",
    headline: "Need to sell soon?",
    introduction: "If you already have a moving date you can call Logan before you pack. He’ll ask what needs work and when you need the money.",
    focusTitle: "Is the date firm?",
    focusCopy: "We need to check the title work and who will fund the purchase before you count on a closing date.",
    formIntro: "Ask Logan about your moving date",
    actionLabel: "Talk About My Timeline",
    stickyLabel: "Talk Timing",
    prioritiesHeading: "What could hold up the sale?",
    priorities: [
      { title: "Moving out", copy: "We can discuss extra time to move or leaving furniture behind. The buyer has to agree to those terms." },
      { title: "Title work", copy: "A missing signature or an old lien can take time to clear. The title company can help identify either issue." },
      { title: "Payment", copy: "Signing and getting paid can happen on different days. The closing office can confirm when you’ll have the money." },
    ],
    pathOrder: [2, 0, 1, 3],
  },
  urgent_timeline: {
    key: "urgent_timeline",
    lane: "urgent",
    headline: "Sell without repairing first?",
    introduction: "Yes. You can ask us for an offer with the work unfinished. You can also list the house as is with an agent.",
    focusTitle: "Already have a repair bid?",
    focusCopy: "Logan can tell you whether that work would change our offer. You don’t need a bid to call.",
    formIntro: "Ask Logan about repairs",
    actionLabel: "Discuss Selling As-Is",
    stickyLabel: "Sell As-Is",
    prioritiesHeading: "Would fixing it first pay off?",
    priorities: [
      { title: "The price today", copy: "We can make an offer based on the house as it stands. An agent can also show you recent sales of similar homes." },
      { title: "The repair bill", copy: "A new roof may make the house easier to sell. It may not raise the price by the full cost of the work." },
      { title: "The deadline", copy: "Waiting for a contractor means paying for the house in the meantime. We can take a look before the work starts." },
    ],
    pathOrder: [2, 0, 1, 3],
  },
  options_net_tradeoffs: {
    key: "options_net_tradeoffs",
    lane: "options",
    headline: "Compare ways to sell your house",
    introduction: "An offer that leaves the roof repair to you can be hard to compare with one that includes the work. Logan can explain what our price covers.",
    focusTitle: "What does our offer cover?",
    focusCopy: "We can put the price and agreed costs in writing. The closing office can explain the deductions before you decide.",
    formIntro: "Ask Logan about our offer",
    actionLabel: "Compare My Selling Options",
    stickyLabel: "Compare Options",
    prioritiesHeading: "What changes the amount you keep?",
    priorities: [
      { title: "Repairs", copy: "We figure unfinished work into our price. Another buyer might want you to finish it before closing." },
      { title: "Time", copy: "Utilities and insurance still cost money while the house sits empty." },
      { title: "Costs at closing", copy: "The loan payoff and any credits you agree to can lower the amount you receive. The closing office can explain each deduction." },
    ],
    pathOrder: [0, 1, 2, 3],
  },
  options_real_problem: {
    key: "options_real_problem",
    lane: "options",
    headline: "Need help deciding how to sell?",
    introduction: "You can ask Logan about a repair bill or an upcoming move before you decide whether you want an offer.",
    focusTitle: "What if I live out of town?",
    focusCopy: "You can call before you make the drive. A visit can wait until you’ve worked out who has a key.",
    formIntro: "Request a call from Logan",
    actionLabel: "Talk Through My Situation",
    stickyLabel: "Talk It Through",
    prioritiesHeading: "What if the house is still full?",
    priorities: [
      { title: "Family belongings", copy: "You can show us the house while your family is still deciding what to keep." },
      { title: "Access", copy: "If you live out of town we can arrange a visit with your permission and someone who has a key." },
      { title: "Cleanup", copy: "We can discuss what stays and who pays for hauling. Those details can go in the written agreement." },
    ],
    pathOrder: [0, 1, 2, 3],
  },
};

function singleValue(value: string | string[] | undefined): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

/** Only fixed public copy is selected; arbitrary URL text is never rendered. */
export function getSellerOptionsLanding(params: SellerOptionsSearchParams): SellerOptionsLanding {
  const content = singleValue(params.utm_content);
  if (Object.prototype.hasOwnProperty.call(AD_LANDINGS, content)) return AD_LANDINGS[content];
  const lane = singleValue(params.utm_term);
  if (lane === "urgent") return AD_LANDINGS.urgent_fast_sale;
  if (lane === "options") return AD_LANDINGS.options_real_problem;
  return GENERAL;
}
