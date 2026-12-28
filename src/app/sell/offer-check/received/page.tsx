import type { Metadata } from 'next';
import { RequestStatus } from './RequestStatus';
import { SITE } from '@/lib/constants';
import { MetaReceiptTracker } from '@/components/analytics/MetaReceiptTracker';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Your call request', robots: { index: false, follow: false }, referrer: 'no-referrer' };
export default function MetaOfferReceivedPage() {
  return <main id="main-content" className="mx-auto max-w-2xl px-5 py-32">
    <RequestStatus />
    <a href={`tel:${SITE.phone.replace(/\D/g, '')}`} className="btn-secondary mt-6">Call {SITE.phone}</a>
    <div><MetaReceiptTracker pixelId={process.env.META_ADS_PIXEL_ID || ''}
      mode={process.env.META_ADS_MEASUREMENT_MODE || 'disabled'} deployment={process.env.VERCEL_ENV || ''} /></div>
  </main>;
}
