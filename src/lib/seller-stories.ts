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
      "An inherited house can be sold before every room is empty.",
    intro: "Logan can talk through what your family wants to keep and what a buyer could take care of.",
    hook: "Time to pick things up",
    propertySnapshot: [
      "The whole garage from the door so everyone can see what is there.",
      "Any items family members still want to claim.",
      "The path from the workbench to the driveway. Check if a vehicle can get close enough to load it.",
    ],
    sellerPriority: [
      "Can we leave the garage as it sits after the workbench is gone?",
      "Would a second trip to pick up the dresser change the date we need to turn over the keys?",
    ],
    handoff: "If a relative needs another trip the agreement can include a pickup date.",
    link: "/sell-house-probate-spokane",
    linkLabel: "Selling during probate",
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
      "You can ask for a price with the old carpet still in place.",
    intro: "We account for repairs in our offer. New flooring may add little to the price if the buyer plans to replace it.",
    hook: "What about cleanup?",
    propertySnapshot: [
      "Take a photo of damaged flooring in each room.",
      "Note where water came in and what has been repaired.",
      "Separate anything that still belongs to a tenant from items you can agree to leave.",
    ],
    sellerPriority: [
      "If you plan to replace the flooring anyway, would new carpet change your price?",
      "Does your cleanup estimate include the basement stairs and the garage?",
    ],
    handoff: "We can discuss what stays and who pays to haul it away. Anything still owned by the tenant needs separate attention.",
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
      "You can start the sale by phone even if you’ve already left Post Falls.",
    intro: "A visit may be possible with someone you trust letting us in.",
    hook: "Signing from out of town",
    propertySnapshot: [
      "Which person can open the house for a visit.",
      "Who is checking the heat and water while it sits empty.",
      "Whether the last load in the garage can stay.",
    ],
    sellerPriority: [
      "Do I need to be there for the walkthrough or can someone I trust let you in?",
      "If funding moves to a different day, who has the keys in the meantime?",
    ],
    handoff: "The closing office can confirm where you can sign and when the buyer can take the keys.",
    link: "/sell/as-is#walkthrough",
    linkLabel: "Selling as is",
    whyDirectSaleFit: [
      "Work backward from the last trip you can make. Talk to the closing office about signing from a distance before making plans for the keys.",
    ],
  },
];

export function getSellerStory(slug: string) {
  return SELLER_STORIES.find((story) => story.slug === slug) ?? null;
}
