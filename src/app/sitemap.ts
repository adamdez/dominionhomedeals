import type { MetadataRoute } from 'next'
import { SELLER_STORIES } from '@/lib/seller-stories'
import { getAllSlugs } from '@/lib/neighborhoods'
import { SELLER_SEO_PAGES } from '@/lib/seller-seo-pages'
import { SITE } from '@/lib/constants'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url
  const spokaneRevision = new Date('2026-12-28T21:22:13+00:00')
  const sellerRevision = new Date('2026-12-27T09:00:00-08:00')
  const legalLastUpdated = new Date('2026-12-28T08:27:00-08:00')
  const priorityNeighborhoods = new Set([
    'spokane-valley',
    'airway-heights',
    'medical-lake',
    'hayden',
    'rathdrum',
  ])

  const staticPages = [
    { url: baseUrl, lastModified: spokaneRevision, changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${baseUrl}/sell`, lastModified: sellerRevision, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${baseUrl}/sell/options`, lastModified: sellerRevision, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/sell/compare-offers`, lastModified: sellerRevision, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/sell/guide`, lastModified: sellerRevision, changeFrequency: 'monthly' as const, priority: 0.85 },
    { url: `${baseUrl}/how-we-calculate-cash-offers-spokane-cda`, lastModified: sellerRevision, changeFrequency: 'monthly' as const, priority: 0.88 },
    { url: `${baseUrl}/stories`, lastModified: sellerRevision, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/sell/as-is`, lastModified: spokaneRevision, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/sell/foreclosure`, lastModified: sellerRevision, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/sell/inherited`, lastModified: sellerRevision, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/sell/landlord`, lastModified: sellerRevision, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/how-we-work`, lastModified: sellerRevision, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: sellerRevision, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/neighborhoods`, lastModified: sellerRevision, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${baseUrl}/privacy`, lastModified: legalLastUpdated, changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: legalLastUpdated, changeFrequency: 'yearly' as const, priority: 0.3 },
  ]

  const neighborhoodPages = getAllSlugs().map((slug) => ({
    url: `${baseUrl}/neighborhoods/${slug}`,
    lastModified: sellerRevision,
    changeFrequency: 'monthly' as const,
    priority: priorityNeighborhoods.has(slug) ? 0.82 : 0.65,
  }))

  const storyPages = SELLER_STORIES.map((story) => ({
    url: `${baseUrl}/stories/${story.slug}`,
    lastModified: sellerRevision,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const sellerSeoPages = SELLER_SEO_PAGES.map((page) => ({
    url: `${baseUrl}/${page.slug}`,
    lastModified: page.lastUpdated ? new Date(page.lastUpdated) : sellerRevision,
    changeFrequency: 'monthly' as const,
    priority: page.slug === 'sell-my-house-fast-spokane' || page.slug === 'sell-my-house-fast-coeur-d-alene' ? 0.95 : 0.88,
  }))

  return [...staticPages, ...sellerSeoPages, ...storyPages, ...neighborhoodPages]
}
