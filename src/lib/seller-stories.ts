export type SellerStory = {
  slug: string;
  title: string;
  location: string;
  situation: string;
  summary: string;
  hook: string;
  intro: string;
  propertySnapshot: string[];
  sellerPriority: string[];
  whyDirectSaleFit: string[];
  handoff: string;
  link: string;
  linkLabel: string;
  area: string;
};

export const SELLER_STORIES: SellerStory[] = [
  {
    slug: "spokane-valley-inherited-rambler",
    area: "spokane-valley",
    title: "Sorting an inherited rambler in Spokane Valley",
    location: "Spokane Valley, WA",
    situation: "Inherited house",
    summary:
      "Imagine you have one Saturday at the house. You need the family photos and a workbench. Your sister wants a dresser but lives out of town.",
    intro:
      "Before renting a truck, agree on the items that can leave that day. Mark anything still in question. Ask if a buyer will take the rest and how that affects the offer.",
    hook: "What should we photograph first?",
    propertySnapshot: [
      "The whole garage from the door so everyone can see what is there.",
      "Any items family members still want to claim.",
      "The path from the workbench to the driveway. Check if a vehicle can get close enough to load it.",
    ],
    sellerPriority: [
      "Can we leave the garage as it sits after the workbench is gone?",
      "Would a second trip to pick up the dresser change the date we need to turn over the keys?",
    ],
    handoff:
      "Walk the rooms together. Put anything still reserved for family on a final list. Agree in writing on who gets access and the last pickup date.",
    link: "/sell-house-probate-spokane",
    linkLabel: "What to check during probate",
    whyDirectSaleFit: [
      "Before renting a truck, agree on the items that can leave that day. Mark anything still in question. Ask if a buyer will take the rest and how that affects the offer.",
    ],
  },
  {
    slug: "north-spokane-former-rental",
    area: "north-spokane",
    title: "A North Spokane rental after move out",
    location: "North Spokane, WA",
    situation: "Vacant rental",
    summary:
      "The tenant is out. The carpet is worn through and there’s a sofa in the basement. Is it worth paying for another round of repairs?",
    intro:
      "Before booking a flooring crew, ask a buyer to price the house exactly as it sits. Then ask what would change if you cleared the basement yourself.",
    hook: "What belongs on the walkthrough list?",
    propertySnapshot: [
      "Take a photo of damaged flooring in each room.",
      "Note where water came in and what has been repaired.",
      "Separate anything that still belongs to a tenant from items you can agree to leave.",
    ],
    sellerPriority: [
      "If you plan to replace the flooring anyway, would new carpet change your price?",
      "Does your cleanup estimate include the basement stairs and the garage?",
    ],
    handoff:
      "Write down which appliances stay and who will handle any remaining belongings. Agree when utilities and keys will change hands.",
    link: "/sell-rental-property-spokane",
    linkLabel: "Compare rental sale options",
    whyDirectSaleFit: [
      "Before booking a flooring crew, ask a buyer to price the house exactly as it sits. Then ask what would change if you cleared the basement yourself.",
    ],
  },
  {
    slug: "post-falls-vacant-relocation",
    area: "post-falls",
    title: "Leaving a vacant house in Post Falls",
    location: "Post Falls, ID",
    situation: "Moving away",
    summary:
      "Suppose you’ve moved for work. An empty house is still costing you money and the next round trip takes most of a day.",
    intro:
      "Work backward from the last trip you can make. Talk to the closing office about signing from a distance before making plans for the keys.",
    hook: "What can you settle by phone?",
    propertySnapshot: [
      "Which person can open the house for a visit.",
      "Who is checking the heat and water while it sits empty.",
      "Whether the last load in the garage can stay.",
    ],
    sellerPriority: [
      "Do I need to be there for the walkthrough or can someone I trust let you in?",
      "If funding moves to a different day, who has the keys in the meantime?",
    ],
    handoff:
      "Confirm how you’ll hear that the sale has closed. Choose a person to collect the spare key and check the garage door remote.",
    link: "/sell/as-is#walkthrough",
    linkLabel: "Plan the last trip",
    whyDirectSaleFit: [
      "Work backward from the last trip you can make. Talk to the closing office about signing from a distance before making plans for the keys.",
    ],
  },
];

export function getSellerStory(slug: string) {
  return SELLER_STORIES.find((story) => story.slug === slug) ?? null;
}
