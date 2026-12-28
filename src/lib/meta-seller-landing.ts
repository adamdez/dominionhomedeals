export type MetaSellerVariant = 'repairs' | 'estate' | 'direct'

// A fixed message treatment keeps the existing direct-offer form and tracking.
export const META_MOVE_AFTER_COPY = {
  headline: 'Sell first. Move after.',
  intro: 'Need the money from selling your house before you can move? Ask about selling as-is with a move-out date after closing. For houses in Spokane and nearby North Idaho.',
  terms: 'A title company holds the agreed portion of your proceeds in escrow. Before you agree, we explain the move-out date, release conditions, any occupancy costs and the money you receive at closing. The terms are put in writing.',
} as const

export const META_MID_PROJECT_COPY = {
  headline: 'Sell your house mid-remodel.',
  intro: 'Ready to sell instead of putting more time and money into the remodel? Request a cash offer without finishing the project. For houses in Spokane and nearby North Idaho.',
} as const

export function usesMidProjectMessage(query: Record<string, string | string[] | undefined>, variant: MetaSellerVariant): boolean {
  return variant === 'direct' && query.message === 'mid_project'
}

export function usesMoveAfterMessage(query: Record<string, string | string[] | undefined>, variant: MetaSellerVariant): boolean {
  return variant === 'direct' && query.message === 'move_after'
}

export const META_SELLER_LANDINGS = {
  repairs: {
    headline: 'Can I sell my house before I finish the repairs?',
    intro: 'Yes. You can ask for an offer with the work unfinished. We buy houses in Spokane County and North Idaho.',
    formIntro: 'We’ll look up the house before we call. You don’t need repair estimates.',
  },
  estate: {
    headline: 'Selling an inherited house in Spokane County',
    intro: 'You can ask about the house while the family is still sorting through belongings or finding out who can sign.',
    formIntro: 'You can explain where things stand with the estate on the call.',
  },
  direct: {
    headline: 'Ask for a cash offer on your house as it is.',
    intro: 'We consider houses in Spokane and nearby North Idaho. You can call before you hire a contractor or clean up.',
    formIntro: 'We’ll call to discuss the house. You don’t have to accept an offer.',
  },
} satisfies Record<MetaSellerVariant, { headline: string; intro: string; formIntro: string }>

// Only fixed message keys choose copy. Never interpolate a visitor's URL into copy.
export function resolveMetaSellerVariant(query: Record<string, string | string[] | undefined>): MetaSellerVariant {
  if (query.variant === 'estate' || query.variant === 'direct' || query.variant === 'repairs') return query.variant
  if (query.utm_content === 'dh_inherited_v1') return 'estate'
  if (query.utm_content === 'dh_direct_v1') return 'direct'
  return 'repairs'
}
