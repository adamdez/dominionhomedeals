import { after, NextRequest, NextResponse } from 'next/server'
import { randomUUID } from 'node:crypto'
import { queueTeamLeadAlerts, dispatchTeamLeadAlerts } from '@/server/team-lead-alerts'
import { validateScreening, SCREENING_VERSION } from '@/lib/seller-screening-server'
import { screeningRequestContext, screeningServerEvent, type ScreeningProgressContext } from '@/lib/screening-progress'
import { SITE } from '@/lib/constants'
import {
  DOMINION_OPTIONS_FLOW, DominionOptionsSubmissionConflictError,
  dominionOptionsDeliveryStatus, isDominionOptionsSubmissionId,
  claimHomeCallback, recordDominionLeadSubmission, recordDominionOptionsLeadSubmission,
  recordDominionOptionsDelivery,
  type DominionDeliveryMap, type DominionDeliveryOutcome,
  type DominionSellerAuthority,
} from '@/lib/dominion-leads'
import { syncSellerLeadToMailchimp } from '@/lib/mailchimp'
import { reportOpenAILeadCreated, type OpenAIConversionOutcome } from '@/server/openai-ads-conversions'
import { isSellerMeasurementQa } from '@/lib/seller-measurement-policy'
import { metaMeasurementConfig, reportMetaLead, type MetaConversionOutcome, type MetaLeadInput } from '@/server/meta-ads-conversions'
import { buildMetaFeedbackContext, withdrawMetaFeedbackPermission } from '@/server/meta-seller-feedback-context'
import { hasMetaMeasurementPermission, normalizeMetaClickCookie, META_MEASUREMENT_CONSENT_VERSION, type MetaMeasurementChoice } from '@/lib/meta-measurement-policy'
import { normalizeSellerFunnelEvent, recordSellerFunnelEvent } from '@/lib/seller-funnel-events'
import {
  META_SELLER_QUALIFICATION_VERSION,
  metaSellerQualificationSummary,
  metaSellerServiceArea,
  metaSellerFollowUpTier,
  META_SELLER_FOLLOWUP_LABELS,
  validateMetaSellerQualification,
  type NormalizedMetaSellerQualification,
} from '@/lib/meta-seller-qualifier'
import {
  normalizeMetaSellerFunnelEvent,
  recordMetaSellerFunnelEvent,
} from '@/lib/meta-seller-funnel-events'

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface LeadPayload {
  screeningVersion?: unknown
  screeningAnswers?: unknown
  screeningContact?: unknown
  screeningJourney?: unknown
  reasonDetail?: unknown
  homeCallback?: boolean
  message?: string
  internalQa?: boolean
  address: string
  city?: string
  state?: string
  zip?: string
  condition?: string
  timeline?: string
  primaryConstraint?: string
  firstName: string
  lastName?: string
  phone: string
  email?: string
  tcpaConsent?: boolean
  tcpaTimestamp?: string | null
  sms_consent?: boolean
  sms_consent_timestamp?: string | null
  smsOptIn?: boolean
  smsOptInTimestamp?: string | null
  honeypot?: string
  source?: string
  landingPage?: string
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  utmTerm?: string
  utmContent?: string
  gclid?: string
  oppref?: string
  gbraid?: string
  wbraid?: string
  gadSource?: string
  gadCampaignId?: string
  keyword?: string
  matchtype?: string
  adgroup?: string
  searchterm?: string
  openaiObref?: string
  adAttribution?: Record<string, unknown>
  submissionFlow?: string
  submissionId?: string
  funnelVisitId?: string
  sellerAuthority?: DominionSellerAuthority
  qualificationVersion?: string
  serviceArea?: string
  propertyType?: string
  listingStatus?: string
  offerReadiness?: string
  priceTradeoff?: string
  sellerReason?: string
  bestTimeToSpeak?: string
  contactConsent?: boolean
  metaVariant?: string
  metaMeasurement?: MetaMeasurementChoice
  metaPrivacyToken?: unknown
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function validatePhone(phone: string): boolean {
  return phone.replace(/\D/g, '').length >= 10
}

function validateEmail(email: string): boolean {
  return /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)
}

function sanitize(str: string): string {
  return str
    .trim()
    .substring(0, 500)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function plainText(value: string): string {
  return value.trim().slice(0, 500)
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

const AD_ATTRIBUTION_KEYS = new Set([
  'msclkid',
  'utm_id',
  'ms_campaign_id',
  'ms_adgroup_id',
  'ms_matchtype',
  'ms_network',
  'ms_device',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'gbraid',
  'wbraid',
  'gad_source',
  'gad_campaignid',
  'campaign_id',
  'adset_id',
  'ad_group_id',
  'ad_id',
  'creative_id',
  'keyword',
  'matchtype',
  'adgroup',
  'searchterm',
])

const CALLBACK_AD_KEYS = new Set([
  ...AD_ATTRIBUTION_KEYS, 'utm_adgroup', 'reason', 'cq_src', 'cq_med', 'cq_plac', 'cq_net', 'cq_plt',
])

function sanitizeAttribution(raw: unknown, preserveRawValues = false, homeCallback = false): Record<string, string> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}

  const allowedKeys = homeCallback ? CALLBACK_AD_KEYS : AD_ATTRIBUTION_KEYS
  const entries = Object.entries(raw as Record<string, unknown>)
    .filter(([key, value]) => {
      const normalizedKey = key.toLowerCase()
      return (
        typeof value === 'string' &&
        (preserveRawValues
          ? value.length > 0 && value.length <= 8192
          : value.trim().length > 0) &&
        (allowedKeys.has(normalizedKey) || normalizedKey.startsWith('hsa_') ||
          (preserveRawValues && normalizedKey === 'oppref'))
      )
    })
    // The official opaque referral must survive every storage/forwarding hop
    // byte-for-byte, including whitespace. Do not silently truncate it.
    .sort(([a], [b]) => preserveRawValues ? Number(b === 'oppref') - Number(a === 'oppref') : 0)
    .map(([key, value]) => {
      const normalizedKey = key.toLowerCase()
      return [sanitize(normalizedKey).slice(0, 80), preserveRawValues
        ? String(value) : (homeCallback ? plainText : sanitize)(String(value)).slice(0, 300)] as const
    })
    .filter(([key, value]) => key && value)
    .slice(0, 80)

  return Object.fromEntries(entries)
}

function attributionSummary(adAttribution: Record<string, string>): string {
  return Object.entries(adAttribution)
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n')
}

function optionalText(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

function getTeamSmsRecipients(): string[] {
  const configured = process.env.LEAD_SMS_RECIPIENTS
    ?.split(',')
    .map((recipient) => recipient.trim())
    .filter(Boolean)

  if (configured?.length) return configured

  return [
    '5095907091@mms.att.net', // Adam - AT&T MMS gateway is more reliable than txt.att.net.
    '5096669518@vtext.com', // Logan - Verizon
  ]
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => {
      setTimeout(() => reject(new Error(`${label} timed out after ${timeoutMs}ms`)), timeoutMs)
    }),
  ])
}

function withOptionsTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout>
  const timeout = new Promise<T>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out after ${timeoutMs}ms`)), timeoutMs)
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

function optionsFailure(error: string, status: number) {
  return NextResponse.json({ success: false, accepted: false, controlRecorded: false,
    receiptId: null, duplicate: false, error }, { status })
}

function settledDelivery(result: PromiseSettledResult<DominionDeliveryOutcome>): DominionDeliveryOutcome {
  // A timed-out/non-acknowledged operation may have completed remotely.
  // Never claim it failed safely, or blindly replay it on a duplicate request.
  return result.status === 'fulfilled' ? result.value : { status: 'outcome_unknown' }
}

async function recordOptionsFunnelMilestone(input: {
  eventId: string
  visitId: string
  eventType: 'lead_accepted' | 'conversion_reported' | 'conversion_failed' | 'conversion_validated' | 'conversion_skipped' | 'conversion_unknown'
  occurredAt: string
  leadReceiptId: string
  detail?: string
  adAttribution: Record<string, string>
}) {
  const event = normalizeSellerFunnelEvent({
    eventId: input.eventId,
    visitId: input.visitId,
    eventType: input.eventType,
    occurredAt: input.occurredAt,
    pagePath: '/sell/options',
    leadReceiptId: input.leadReceiptId,
    detail: input.detail,
    platform: 'unknown',
    deviceClass: 'unknown',
    viewportBucket: 'unknown',
    referrerClass: 'unknown',
    attribution: input.adAttribution,
  })
  if (!event) throw new Error('Invalid server seller-funnel milestone.')
  return recordSellerFunnelEvent(event)
}

async function recordMetaSellerLeadAccepted(input: {
  eventId: string
  visitId: string
  occurredAt: string
  leadReceiptId: string
  variant: 'repairs' | 'estate' | 'direct'
  adAttribution: Record<string, string>
}) {
  const event = normalizeMetaSellerFunnelEvent({
    eventId: input.eventId,
    visitId: input.visitId,
    eventType: 'lead_accepted',
    occurredAt: input.occurredAt,
    stage: 'contact',
    detail: 'server_accepted',
    leadReceiptId: input.leadReceiptId,
    variant: input.variant,
    attribution: input.adAttribution,
  })
  if (!event) throw new Error('Invalid Meta seller lead milestone.')
  return recordMetaSellerFunnelEvent(event)
}

async function reportAndRecordOpenAIConversion(input: {
  internalQa: boolean
  submissionId: string
  funnelVisitId?: string
  occurredAt: string
  leadReceiptId: string
  oppref?: string
  obref?: string
  adAttribution: Record<string, string>
}): Promise<OpenAIConversionOutcome> {
  const outcome = await reportOpenAILeadCreated({
    submissionId: input.submissionId,
    occurredAt: input.occurredAt,
    oppref: input.oppref,
    obref: input.obref,
    internalQa: input.internalQa,
  })

  try {
    if (!input.funnelVisitId) return outcome
    await recordOptionsFunnelMilestone({
      eventId: randomUUID(),
      visitId: input.funnelVisitId,
      eventType: outcome.status === 'skipped' ? 'conversion_skipped' :
        outcome.status === 'outcome_unknown' ? 'conversion_unknown' :
        outcome.status !== 'provider_accepted' ? 'conversion_failed' :
          outcome.measurementMode === 'validation' ? 'conversion_validated' : 'conversion_reported',
      occurredAt: new Date().toISOString(),
      leadReceiptId: input.leadReceiptId,
      detail: outcome.referenceId || outcome.status,
      adAttribution: input.adAttribution,
    })
  } catch (error) {
    console.error('[OPENAI CONVERSION AUDIT EVENT ERROR]', {
      receiptId: input.leadReceiptId,
      message: error instanceof Error ? error.message : 'Unknown conversion audit error.',
    })
  }
  return outcome
}

// Rate limiting
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 3600000 })
    return false
  }
  entry.count++
  return entry.count > 5
}

/* ------------------------------------------------------------------ */
/*  Email via Resend                                                   */
/* ------------------------------------------------------------------ */

function isListingInquiry(lead: Record<string, unknown>) {
  const source = typeof lead.source === 'string' ? lead.source : ''
  const page = typeof lead.landingPage === 'string' ? lead.landingPage : ''
  return /^off-market-[a-z0-9-]+$/.test(source) && page === `/off-market/${source.slice(11)}`
}

async function sendEmailNotification(lead: Record<string, unknown>): Promise<DominionDeliveryOutcome> {
  const RESEND_API_KEY = process.env.RESEND_API_KEY
  if (!RESEND_API_KEY) {
    console.log('[EMAIL] No RESEND_API_KEY set — skipping email for lead:', lead.firstName, lead.lastName, lead.city)
    return { status: 'skipped' }
  }

  const listingInquiry = isListingInquiry(lead)
  const priorityLabel = lead.followUpLabel ? String(lead.followUpLabel) : lead.timeline === 'ASAP' ? '🔴 URGENT' : lead.timeline === 'Soon' ? '🟡 SOON' : '🟢 NORMAL'
  const optionsSubmissionId = lead.submissionFlow === DOMINION_OPTIONS_FLOW &&
    isDominionOptionsSubmissionId(lead.submissionId) ? lead.submissionId.toLowerCase() : null

  const htmlLead = listingInquiry || lead.homeCallback || lead.submissionFlow === DOMINION_OPTIONS_FLOW
    ? Object.fromEntries(Object.entries(lead).map(([key, value]) =>
      [key, typeof value === 'string' ? escapeHtml(value) : value]))
    : lead
  const propertyLine = [htmlLead.city, htmlLead.state, htmlLead.zip].filter(Boolean).join(' ').trim() || 'Not provided'
  const email = typeof htmlLead.email === 'string' && htmlLead.email ? htmlLead.email : ''
  const emailCell = email
    ? `<a href="mailto:${email}" style="color: #1a3a2a;">${email}</a>`
    : 'Not provided'
  const adAttribution =
    lead.adAttribution && typeof lead.adAttribution === 'object' && !Array.isArray(lead.adAttribution)
      ? (lead.adAttribution as Record<string, string>)
      : {}
  const adAttributionHtml = Object.entries(adAttribution)
    .map(([key, value]) => `<br/>${key}: ${lead.homeCallback || lead.submissionFlow === DOMINION_OPTIONS_FLOW
      ? escapeHtml(value) : value}`)
    .join('')

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: #1a3a2a; color: white; padding: 20px 24px; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0; font-size: 20px;">🏠 ${listingInquiry ? 'New buyer inquiry' : 'New Lead'} from dominionhomedeals.com</h1>
        <p style="margin: 4px 0 0; opacity: 0.8; font-size: 14px;">${listingInquiry ? 'Listing inquiry' : `${priorityLabel} — ${htmlLead.timeline}`}</p>
      </div>
      
      <div style="background: #f9f8f6; padding: 24px; border: 1px solid #e5e3df;">
        <h2 style="margin: 0 0 16px; font-size: 16px; color: #1a3a2a;">Contact Info</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 6px 0; color: #666; width: 120px;">Name</td>
            <td style="padding: 6px 0; font-weight: 600;">${htmlLead.firstName} ${htmlLead.lastName}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #666;">Phone</td>
            <td style="padding: 6px 0; font-weight: 600;"><a href="tel:${htmlLead.phone}" style="color: #1a3a2a;">${htmlLead.phone}</a></td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #666;">Email</td>
            <td style="padding: 6px 0;">${emailCell}</td>
          </tr>
        </table>
      </div>

      <div style="padding: 24px; border: 1px solid #e5e3df; border-top: none;">
        <h2 style="margin: 0 0 16px; font-size: 16px; color: #1a3a2a;">Property Details</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 6px 0; color: #666; width: 120px;">Address</td>
            <td style="padding: 6px 0; font-weight: 600;">${htmlLead.address}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #666;">City / State</td>
            <td style="padding: 6px 0;">${propertyLine}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #666;">Condition</td>
            <td style="padding: 6px 0;">${htmlLead.condition}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #666;">Timeline</td>
            <td style="padding: 6px 0; font-weight: 600; color: ${lead.timeline === 'ASAP' ? '#dc2626' : '#1a3a2a'};">${htmlLead.timeline}</td>
          </tr>${lead.submissionFlow === DOMINION_OPTIONS_FLOW ? `
          <tr>
            <td style="padding: 6px 0; color: #666;">Main problem</td>
            <td style="padding: 6px 0;">${htmlLead.primaryConstraint}</td>
          </tr>` : ''}
        </table>
      </div>

      ${lead.homeCallback && htmlLead.message ? `<p style="white-space:pre-wrap;">Seller request: ${htmlLead.message}</p>` : ''}
      ${listingInquiry ? `<div style="padding: 24px; border: 1px solid #e5e3df;"><p>Buyer message:</p><p style="white-space: pre-wrap;">${htmlLead.message || 'No message included.'}</p></div>` : ''}
      <div style="padding: 24px; border: 1px solid #e5e3df; border-top: none; border-radius: 0 0 8px 8px;">
        <h2 style="margin: 0 0 12px; font-size: 16px; color: #1a3a2a;">SMS Consent</h2>
        <p style="margin: 0; font-size: 12px; color: #888;">
          SMS consent: ${lead.smsConsent ? 'Yes' : 'No'}<br/>
          SMS consent captured at: ${lead.smsConsent ? htmlLead.smsConsentTimestamp : 'Not opted in'}<br/>
          SMS consent IP: ${htmlLead.smsConsentIP}<br/>
          Source: ${htmlLead.source} | Page: ${htmlLead.landingPage}
        </p>
        ${lead.utmSource ? `<p style="margin: 8px 0 0; font-size: 12px; color: #888;">UTM: ${htmlLead.utmSource} / ${htmlLead.utmMedium} / ${htmlLead.utmCampaign}</p>` : ''}
        ${lead.gclid ? `<p style="margin: 8px 0 0; font-size: 12px; color: #888;">GCLID: ${htmlLead.gclid}</p>` : ''}
        ${adAttributionHtml ? `<p style="margin: 8px 0 0; font-size: 12px; color: #888;">Ad params:${adAttributionHtml}</p>` : ''}
      </div>
    </div>
  `

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Dominion Homes Leads <leads@dominionhomedeals.com>',
        to: ['adam@dominionhomedeals.com', 'logan@dominionhomedeals.com', 'leads@dominionhomedeals.com'],
        subject: `${listingInquiry ? 'New buyer inquiry:' : `${priorityLabel} New Lead:`} ${lead.firstName} ${lead.lastName} — ${lead.address}, ${lead.city}`,
        html: htmlBody,
        // The trusted-sender Gmail guard uses both headers, never copy/subject text.
        ...(optionsSubmissionId ? { headers: {
          'X-Dominion-Submission-Flow': DOMINION_OPTIONS_FLOW,
          'X-Dominion-Submission-Id': optionsSubmissionId,
        } } : {}),
      }),
    })

    if (!res.ok) {
      const errorText = await res.text()
      console.error('[EMAIL ERROR]', errorText)
      return { status: 'failed' }
    } else {
      if (optionsSubmissionId || lead.homeCallback) {
        const data = await res.json()
        if (!data || typeof data.id !== 'string' || !data.id.trim() ||
            (lead.homeCallback && (data.error || data.success === false))) {
          // A 2xx without a provider message ID cannot be reconciled as confirmed
          // acceptance. Keep the durable inquiry; do not blindly send it again.
          console.error('[EMAIL] Message acknowledgment was not confirmed')
          return { status: 'outcome_unknown' }
        }
        console.log('[EMAIL] Notification accepted:', data.id)
        return { status: 'provider_accepted', referenceId: data.id }
      }
      console.log('[EMAIL] Sent to adam@ and logan@dominionhomedeals.com')
      return { status: 'provider_accepted' }
    }
  } catch (err) {
    console.error('[EMAIL ERROR]', err)
    return { status: 'outcome_unknown' }
  }
}

/* ------------------------------------------------------------------ */
/*  SMS via email-to-SMS carrier gateway (uses Resend, no Twilio)      */
/* ------------------------------------------------------------------ */

async function sendSmsNotification(lead: Record<string, unknown>) {
  if (lead.submissionFlow === DOMINION_OPTIONS_FLOW) return
  const RESEND_API_KEY = process.env.RESEND_API_KEY
  if (!RESEND_API_KEY) {
    console.log('[SMS] No RESEND_API_KEY — skipping SMS notification')
    return
  }

  const priorityEmoji = lead.timeline === 'ASAP' ? '🔴 URGENT' : lead.timeline === 'Soon' ? '🟡 SOON' : '🟢'

  // Keep it short — carrier SMS gateways truncate long messages
  const message = isListingInquiry(lead)
    ? `NEW BUYER INQUIRY: ${lead.firstName} ${lead.lastName}\n${lead.address}, ${lead.city}\nPhone: ${lead.phone}\n${lead.message || 'Listing inquiry'}`
    : `${priorityEmoji} NEW LEAD: ${lead.firstName} ${lead.lastName}\n${lead.address}, ${lead.city} ${lead.state}\nPhone: ${lead.phone}\n${lead.condition} | ${lead.timeline}\n\nCall them back ASAP!`

  // Internal team alert gateways. Seller SMS consent is tracked separately.
  const smsRecipients = getTeamSmsRecipients()

  try {
    await Promise.allSettled(
      smsRecipients.map(async (gateway) => {
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: 'Dominion Leads <leads@dominionhomedeals.com>',
            to: [gateway],
            subject: `${isListingInquiry(lead) ? 'New buyer inquiry' : 'New Lead'}: ${lead.firstName} ${lead.lastName}`,
            text: message,
          }),
        })

        if (!res.ok) {
          const errorText = await res.text()
          console.error(`[SMS] Failed to send to ${gateway}:`, errorText)
        } else {
          console.log(`[SMS] Sent to ${gateway}`)
        }
      })
    )
  } catch (err) {
    console.error('[SMS ERROR]', err)
  }
}

/* ------------------------------------------------------------------ */
/*  Forward lead to Sentinel CRM                                       */
/* ------------------------------------------------------------------ */

async function forwardToSentinel(lead: Record<string, unknown>): Promise<void> {
  if (lead.submissionFlow === DOMINION_OPTIONS_FLOW) return
  // The legacy destination returned DEPLOYMENT_NOT_FOUND. Do not send owner
  // information to an obsolete deployment just because its old variables exist.
  if (process.env.SENTINEL_WEBFORM_ENABLED !== 'true') return
  const sentinelUrl = process.env.SENTINEL_API_URL
  const intakeSecret = process.env.SENTINEL_INTAKE_SECRET

  if (!sentinelUrl || !intakeSecret) {
    console.log('[SENTINEL] Not configured — skipping CRM forwarding')
    return
  }

  try {
    const adAttribution =
      lead.adAttribution && typeof lead.adAttribution === 'object' && !Array.isArray(lead.adAttribution)
        ? (lead.adAttribution as Record<string, string>)
        : {}
    const adNotes = attributionSummary(adAttribution)

    const res = await fetch(`${sentinelUrl}/api/inbound/webform`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-intake-secret': intakeSecret,
      },
      body: JSON.stringify({
        // Contact info
        name: `${lead.firstName} ${lead.lastName}`.trim(),
        owner_name: `${lead.firstName} ${lead.lastName}`.trim(),
        phone: lead.phone,
        email: lead.email,

        // Property
        property_address: lead.address,
        address: lead.address,
        city: lead.city,
        state: lead.state,
        zip: lead.zip,

        // Attribution
        gclid: lead.gclid || null,
        landing_page: lead.landingPage || null,
        source_vendor: 'dominionhomedeals.com',
        source_campaign: lead.utmCampaign || null,
        intake_method: 'website_form',

        // Context
        notes: [
          `Condition: ${lead.condition}`,
          `Timeline: ${lead.timeline}`,
          lead.utmSource ? `UTM: ${lead.utmSource}/${lead.utmMedium}/${lead.utmCampaign}` : null,
          adNotes ? `Ad attribution:\n${adNotes}` : null,
        ].filter(Boolean).join('\n'),

        // Raw payload for audit
        raw_source_ref: `website_${lead.submittedAt}`,
        received_at: lead.submittedAt,
        sms_consent: lead.smsConsent,
        sms_consent_timestamp: lead.smsConsentTimestamp,
        sms_consent_ip: lead.smsConsentIP,
        ad_attribution: adAttribution,
      }),
    })

    if (!res.ok) {
      const errorText = await res.text()
      console.error('[SENTINEL] Forward failed:', res.status, errorText)
    } else {
      const data = await res.json()
      console.log('[SENTINEL] Lead forwarded successfully:', data.leadId ?? data.resolution ?? 'ok')
    }
  } catch (err) {
    console.error('[SENTINEL] Forward error:', err)
  }
}

/* ------------------------------------------------------------------ */
/*  Forward lead to Lazarus create-only intake                         */
/* ------------------------------------------------------------------ */

async function forwardToLazarus(lead: Record<string, unknown>): Promise<DominionDeliveryOutcome> {
  const isOptionsFlow = lead.submissionFlow === DOMINION_OPTIONS_FLOW
  const isStrictMetaFlow = lead.qualificationVersion === META_SELLER_QUALIFICATION_VERSION
  // Dedicated settings prevent enabling this new flow from rerouting legacy forms.
  // Never fall back between the options-only and existing legacy configurations.
  const intakeUrl = (isOptionsFlow ? process.env.LAZARUS_OPTIONS_INTAKE_URL : process.env.LAZARUS_INTAKE_URL)?.trim()
  const intakeKey = (isOptionsFlow ? process.env.LAZARUS_OPTIONS_INTAKE_CREATE_LEAD_KEY : process.env.LAZARUS_INTAKE_CREATE_LEAD_KEY)?.trim()

  if (!intakeUrl || !intakeKey) {
    console.log('[LAZARUS] Not configured - skipping create-only forwarding')
    return { status: 'skipped' }
  }

  const adAttribution =
    lead.adAttribution && typeof lead.adAttribution === 'object' && !Array.isArray(lead.adAttribution)
      ? (lead.adAttribution as Record<string, string>)
      : {}
  const adNotes = attributionSummary(adAttribution)

  const sourceDetails = Object.fromEntries(
    Object.entries({
      sourceLabel: isStrictMetaFlow ? 'Dominion Meta seller conversation' : 'Dominion website seller form',
      sourceType: 'Website',
      propertyZip: optionalText(lead.zip),
      landingPage: optionalText(lead.landingPage),
      utmSource: optionalText(lead.utmSource),
      utmMedium: optionalText(lead.utmMedium),
      utmCampaign: optionalText(lead.utmCampaign),
      utmTerm: optionalText(lead.utmTerm),
      utmContent: optionalText(lead.utmContent),
      gclid: optionalText(lead.gclid),
      ...(isOptionsFlow ? {
        condition: typeof lead.condition === 'string' ? lead.condition : null,
        timeline: typeof lead.timeline === 'string' ? lead.timeline : null,
        smsConsent: lead.smsConsent === true ? 'yes' : 'no',
        smsConsentCapturedAt: lead.smsConsent === true && typeof lead.smsConsentTimestamp === 'string'
          ? lead.smsConsentTimestamp : null,
        smsConsentIp: lead.smsConsent === true && typeof lead.smsConsentIP === 'string'
          ? lead.smsConsentIP : null,
        oppref: typeof adAttribution.oppref === 'string' && adAttribution.oppref.length > 0
          ? adAttribution.oppref : null,
        primaryConstraint: optionalText(lead.primaryConstraint),
        submissionFlow: DOMINION_OPTIONS_FLOW,
        submissionId: optionalText(lead.submissionId),
        sellerAuthority: optionalText(lead.sellerAuthority),
        qualificationVersion: isStrictMetaFlow ? META_SELLER_QUALIFICATION_VERSION : null,
        metaVariant: isStrictMetaFlow ? optionalText(lead.metaVariant) : null,
        followUpTier: isStrictMetaFlow ? optionalText(lead.followUpTier) : null,
        followUpLabel: isStrictMetaFlow ? optionalText(lead.followUpLabel) : null,
        metaSellerAssessmentJson: isStrictMetaFlow ? JSON.stringify(lead.metaSellerAssessment) : null,
        qualificationStatus: isStrictMetaFlow ? 'self_reported_not_human_verified' : null,
        adAttributionJson: JSON.stringify(adAttribution),
        intakeMode: 'create_only',
        automatedSellerSms: 'disabled_for_this_intake',
      } : {}),
    }).filter(([, value]) => typeof value === 'string' && (isOptionsFlow ? value.length > 0 : value.trim()))
  )

  const notes = [
    'Website seller lead from dominionhomedeals.com.',
    lead.submittedAt ? `Submitted: ${lead.submittedAt}` : null,
    lead.homeCallback && lead.message ? `Seller request: ${lead.message}` : null,
    lead.condition ? `Condition: ${lead.condition}` : null,
    lead.timeline ? `Timeline: ${lead.timeline}` : null,
    isOptionsFlow && lead.primaryConstraint
      ? `${isStrictMetaFlow ? 'Follow-up assessment' : 'Main problem to solve'}: ${lead.primaryConstraint}`
      : null,
    isStrictMetaFlow && lead.landingPage === '/sell/property-check' && lead.message
      ? `Seller details: ${lead.message}` : null,
    lead.smsConsent ? `SMS consent captured: ${lead.smsConsentTimestamp || 'yes'}` : 'SMS consent: no',
    lead.landingPage ? `Landing page: ${lead.landingPage}` : null,
    adNotes ? `Ad attribution:\n${adNotes}` : null,
  ].filter(Boolean).join('\n')

  try {
    const res = await fetch(intakeUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-lazarus-intake-key': intakeKey,
      },
      body: JSON.stringify({
        name: `${lead.firstName || ''} ${lead.lastName || ''}`.trim(),
        ...(isStrictMetaFlow ? { tags: ['Meta seller', `Follow-up: ${lead.followUpTier}`] } : {}),
        phone: lead.phone,
        email: lead.email,
        address: lead.address,
        city: lead.city,
        state: lead.state,
        zip: lead.zip,
        status: 'new',
        notes,
        sourceDetails,
      }),
    })

    if (!res.ok) {
      const errorText = await res.text()
      console.error('[LAZARUS] Forward failed:', res.status, errorText)
      return { status: 'failed' }
    } else {
      const data = await res.json()
      if (isOptionsFlow) {
        if (!data || typeof data.ppcLeadId !== 'string' || !data.ppcLeadId.trim() ||
          !data.lead || data.lead.id !== data.ppcLeadId ||
          (data.leadId !== undefined && data.leadId !== data.ppcLeadId)) {
          // A generic Leads/Files record is not a PPC card. Require the explicit
          // PPC identity, and reconcile ambiguous responses without replaying.
          console.error('[LAZARUS] Options PPC record acknowledgment was not confirmed')
          return { status: 'outcome_unknown' }
        }
        console.log('[LAZARUS] Options PPC record confirmed:', data.ppcLeadId)
        return { status: 'provider_accepted', referenceId: data.ppcLeadId }
      }
      if (lead.homeCallback) {
        const id = data?.leadId ?? data?.lead?.id
        if (typeof id !== 'string' || !id.trim() || data.error || data.success === false ||
            (data.lead?.id !== undefined && data.lead.id !== id)) {
          return { status: 'outcome_unknown' }
        }
        return { status: 'provider_accepted', referenceId: id.slice(0, 160) }
      }
      console.log('[LAZARUS] Lead created:', data.leadId ?? 'ok')
      return { status: 'provider_accepted', ...(typeof data.leadId === 'string'
        ? { referenceId: data.leadId.slice(0, 160) } : {}) }
    }
  } catch (err) {
    console.error('[LAZARUS] Forward error:', err)
    return { status: 'outcome_unknown' }
  }
}

/* ------------------------------------------------------------------ */
/*  POST handler                                                       */
/* ------------------------------------------------------------------ */

export async function POST(request: NextRequest) {
  let isOptionsFlow = false
  let isStrictMetaFlow = false
  let strictMetaQualification: NormalizedMetaSellerQualification | null = null
  let journey: ScreeningProgressContext | null = null
  const progressEvent = (eventType:'submit_attempted'|'submit_failed', detail:string) => {
    if (!journey) return
    const event=screeningServerEvent(journey,eventType,detail)
    if(event) after(async()=>{try{await withOptionsTimeout(recordMetaSellerFunnelEvent(event),3000,'private screening progress')}catch{console.error('[SCREENING PROGRESS UNAVAILABLE]')}})
  }
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown'

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many submissions. Please try again later.' },
        { status: 429 }
      )
    }

    const contentLength = Number(request.headers.get('content-length') || '0')
    if (contentLength > 100_000) {
      return NextResponse.json({ error: 'Request is too large.' }, { status: 413 })
    }
    const body: LeadPayload = await request.json()
    journey=screeningRequestContext(body,{blocked:request.headers.get('sec-gpc')==='1'||request.headers.get('dnt')==='1',userAgent:request.headers.get('user-agent')||''})
    progressEvent('submit_attempted','server_attempt')
    const isScreeningFlow = body?.screeningVersion === SCREENING_VERSION
    let verifiedScreeningAnswers: Record<string,string> | undefined
    if (body?.screeningVersion !== undefined) {
      const screened = await validateScreening(body)
      if (!screened.ok) {
        progressEvent('submit_failed',screened.status===503?'address_check_unavailable':screened.status===422?'address_not_accepted':screened.status===409?'version_mismatch':'screening_incomplete')
        return NextResponse.json({success:false,accepted:false,error:screened.error},{status:screened.status})
      }
      Object.assign(body, screened.fields)
      verifiedScreeningAnswers=screened.answers
    }
    isOptionsFlow = body?.submissionFlow === DOMINION_OPTIONS_FLOW
    isStrictMetaFlow = isOptionsFlow && [META_SELLER_QUALIFICATION_VERSION, 'meta_distressed_seller_v1'].includes(body?.qualificationVersion || '')

    if (body?.qualificationVersion && !isStrictMetaFlow) {
      return optionsFailure('This form has been updated. Please refresh the page and try again.', 409)
    }

    // Honeypot
    if (body.honeypot) {
      progressEvent('submit_failed','internal_check_stopped')
      console.log(`[SPAM] Honeypot triggered from ${ip}`)
      if (isOptionsFlow) return NextResponse.json({ success: true, accepted: false,
        controlRecorded: false, receiptId: null, duplicate: false, message: 'Thank you!' })
      return NextResponse.json({ success: true, message: 'Thank you!' })
    }

    // Validation
    const errors: string[] = []
    const homeCallback = body.homeCallback === true
    // Older cached forms predate callback IDs. Require a real delivery
    // acknowledgment even for those clients, without changing destinations.
    const cachedSellerForm = !homeCallback && !isOptionsFlow && body.source === 'website' &&
      typeof body.landingPage === 'string' && /^\/sell(?:\/(?:landlord|foreclosure))?\/?(?:\?|$)/.test(body.landingPage)
    if (homeCallback && (isOptionsFlow || body.source !== 'website' ||
        typeof body.landingPage !== 'string' || !/^\/(?!\/)[a-zA-Z0-9/-]*(?:\?[^#]*)?$/.test(body.landingPage) ||
        !isDominionOptionsSubmissionId(body.submissionId) ||
        typeof body.city !== 'string' || !body.city.trim() || !['WA','ID'].includes(body.state || '') ||
        typeof body.phone !== 'string' || !/^1?[2-9]\d{2}[2-9]\d{6}$/.test(body.phone.replace(/\D/g, '')))) {
      return NextResponse.json({success:false,error:'Check the city and request details.'},{status:400})
    }
    if (isOptionsFlow) {
      const textFields = ['address', 'city', 'state', 'zip', 'condition', 'timeline', 'primaryConstraint',
        'firstName', 'lastName', 'phone', 'email', 'source', 'landingPage', 'utmSource', 'utmMedium',
        'utmCampaign', 'utmTerm', 'utmContent', 'gclid', 'oppref', 'gbraid', 'wbraid', 'gadSource',
        'gadCampaignId', 'keyword', 'matchtype', 'adgroup', 'searchterm', 'openaiObref', 'funnelVisitId', 'tcpaTimestamp',
        'sms_consent_timestamp', 'smsOptInTimestamp', 'qualificationVersion', 'serviceArea', 'propertyType',
        'listingStatus', 'offerReadiness', 'priceTradeoff', 'sellerReason', 'bestTimeToSpeak', 'metaVariant'] as const
      if (textFields.some((field) => body[field] != null && typeof body[field] !== 'string')) {
        return optionsFailure('Please check the form details and try again.', 400)
      }
      if (!isDominionOptionsSubmissionId(body.submissionId)) errors.push('Valid submission reference required')
      if (body.funnelVisitId && !isDominionOptionsSubmissionId(body.funnelVisitId)) {
        errors.push('Valid funnel visit reference required')
      }
      if (body.oppref && body.oppref.length > 8192) errors.push('Invalid ad attribution reference')
      if (body.openaiObref && (body.openaiObref.length > 2048 ||
        body.openaiObref.trim() !== body.openaiObref || /[\u0000-\u001f\u007f]/.test(body.openaiObref))) {
        errors.push('Invalid browser attribution reference')
      }
      if (!isStrictMetaFlow && body.sellerAuthority !== 'owner' && body.sellerAuthority !== 'authorized_representative') {
        errors.push('Please confirm your relationship to the property')
      }
      if (!isStrictMetaFlow && !['WA', 'ID'].includes(body.state?.trim().toUpperCase() || '')) {
        errors.push('Please include the property state: WA or ID')
      }
      if (!body.address || body.address.trim().length < 6) errors.push('Complete property address required')
      if (isStrictMetaFlow) {
        const qualification = validateMetaSellerQualification(body)
        if (qualification.ok) strictMetaQualification = qualification.value
        else errors.push(qualification.error)
        if (body.metaVariant !== 'repairs' && body.metaVariant !== 'estate' && body.metaVariant !== 'direct') {
          errors.push('Valid landing-page variant required')
        }
      }
    }
    if (!body.address || body.address.trim().length < 3) errors.push('Address required')
    if (!body.firstName?.trim()) errors.push('First name required')
    if (!body.phone || !validatePhone(body.phone)) errors.push('Valid phone required')
    if (body.email && !validateEmail(body.email)) errors.push('Valid email required')

    if (errors.length > 0) {
      if (isOptionsFlow) return optionsFailure(errors.join('. '), 400)
      return NextResponse.json({ error: 'Validation failed', details: errors }, { status: 400 })
    }

    const submittedAt = new Date().toISOString()
    const smsConsent = body.sms_consent === true || body.smsOptIn === true
    const smsConsentTimestamp = smsConsent
      ? body.sms_consent_timestamp || body.smsOptInTimestamp || submittedAt
      : null
    const submittedAdFields = {
      utm_source: body.utmSource,
      utm_medium: body.utmMedium,
      utm_campaign: body.utmCampaign,
      utm_term: body.utmTerm,
      utm_content: body.utmContent,
      gclid: body.gclid,
      oppref: body.oppref,
      gbraid: body.gbraid,
      wbraid: body.wbraid,
      gad_source: body.gadSource,
      gad_campaignid: body.gadCampaignId,
      keyword: body.keyword,
      matchtype: body.matchtype,
      adgroup: body.adgroup,
      searchterm: body.searchterm,
    }
    // The callback form sends some click IDs only in the original landing URL.
    // Retain recognized campaign fields without copying arbitrary query data.
    let callbackPage = ''
    const callbackFields: Record<string, string> = {}
    if (homeCallback) {
      const [path, query] = body.landingPage!.split('?')
      new URLSearchParams(query).forEach((value, key) => {
        if (CALLBACK_AD_KEYS.has(key) && value.trim() && !callbackFields[key]) {
          callbackFields[key] = value.trim().slice(0, 240)
        }
      })
      const campaign = new URLSearchParams(callbackFields).toString()
      callbackPage = path + (campaign ? '?' + campaign : '')
    }
    const adAttribution = sanitizeAttribution({
      ...callbackFields,
      ...(body.adAttribution || {}),
      // Missing top-level fields must not erase a supplied structured value.
      ...(isOptionsFlow || homeCallback ? Object.fromEntries(Object.entries(submittedAdFields)
        .filter(([, value]) => typeof value === 'string' && value.length > 0)) : submittedAdFields),
    }, isOptionsFlow, homeCallback)
    if (homeCallback && adAttribution.cq_src === 'google_ads') {
      adAttribution.utm_source ||= 'google'
      adAttribution.utm_medium ||= 'cpc'
    }

    const metaArea = strictMetaQualification ? metaSellerServiceArea(strictMetaQualification.serviceArea) : null

    // Build lead object
    const cleanText = isOptionsFlow || homeCallback || cachedSellerForm ? plainText : sanitize
    const lead = {
      homeCallback: homeCallback || cachedSellerForm,
      address: cleanText(body.address),
      city: isScreeningFlow ? cleanText(body.city || '') : isStrictMetaFlow ? metaArea?.city || '' : cleanText(body.city || ''),
      state: isStrictMetaFlow ? metaArea?.state || '' : isOptionsFlow ? body.state!.trim().toUpperCase() : sanitize(body.state || 'WA'),
      zip: cleanText(body.zip || ''),
      message: cleanText((body.message || '').slice(0, 5000)),
      condition: strictMetaQualification?.condition || cleanText(body.condition || 'Not provided'),
      timeline: strictMetaQualification?.timeline || cleanText(body.timeline || 'Not provided'),
      firstName: cleanText(body.firstName),
      lastName: cleanText(body.lastName || ''),
      phone: homeCallback ? body.phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '') :
        body.phone.replace(/\D/g, '').substring(0, 11),
      email: body.email ? cleanText(body.email).toLowerCase() : '',
      tcpaConsented: body.tcpaConsent === true,
      tcpaTimestamp: body.tcpaTimestamp || null,
      tcpaIP: ip,
      smsConsent,
      smsConsentTimestamp,
      smsConsentIP: ip,
      smsOptIn: smsConsent,
      smsOptInTimestamp: smsConsentTimestamp,
      source: cleanText(body.source || 'website'),
      landingPage: isScreeningFlow ? '/sell/property-check' : isStrictMetaFlow ? '/sell/offer-check' : callbackPage || cleanText(body.landingPage || '/'),
      utmSource: homeCallback ? adAttribution.utm_source || '' : cleanText(body.utmSource || ''),
      utmMedium: homeCallback ? adAttribution.utm_medium || '' : cleanText(body.utmMedium || ''),
      utmCampaign: homeCallback ? adAttribution.utm_campaign || '' : cleanText(body.utmCampaign || ''),
      utmTerm: homeCallback ? adAttribution.utm_term || '' : cleanText(body.utmTerm || ''),
      utmContent: homeCallback ? adAttribution.utm_content || '' : cleanText(body.utmContent || ''),
      gclid: adAttribution.gclid || (body.gclid ? cleanText(body.gclid) : null),
      adAttribution,
      submittedAt,
      ...(isOptionsFlow ? {
        primaryConstraint: strictMetaQualification
          ? metaSellerQualificationSummary(strictMetaQualification)
          : cleanText(body.primaryConstraint || 'Not provided'),
        submissionFlow: DOMINION_OPTIONS_FLOW,
        submissionId: body.submissionId!.toLowerCase(),
        funnelVisitId: body.funnelVisitId?.toLowerCase() || '',
        openaiObref: body.openaiObref || '',
        sellerAuthority: strictMetaQualification?.sellerAuthority || body.sellerAuthority,
        ...(isStrictMetaFlow ? {
          qualificationVersion: META_SELLER_QUALIFICATION_VERSION,
          metaVariant: body.metaVariant,
          followUpTier: metaSellerFollowUpTier(strictMetaQualification!),
          followUpLabel: META_SELLER_FOLLOWUP_LABELS[metaSellerFollowUpTier(strictMetaQualification!)],
          metaSellerAssessment: { ...strictMetaQualification,
            ...(isScreeningFlow ? {screeningVersion:SCREENING_VERSION,screeningAnswers:verifiedScreeningAnswers,screeningSummary:cleanText(body.message || ''),humanQualified:false} : {}),
          },
        } : {}),
      } : {}),
    }

    const controlInput = {
      ...(homeCallback ? {callbackNote:lead.message} : {}),
      firstName: lead.firstName, lastName: lead.lastName, phone: lead.phone, email: lead.email,
      address: lead.address, city: lead.city, state: lead.state, zip: lead.zip,
      condition: lead.condition, timeline: lead.timeline,
      source: lead.source, landingPage: lead.landingPage, utmSource: lead.utmSource,
      utmMedium: lead.utmMedium, utmCampaign: lead.utmCampaign, utmTerm: lead.utmTerm,
      utmContent: lead.utmContent, gclid: lead.gclid, adAttribution: lead.adAttribution,
      smsConsent: lead.smsConsent, smsConsentTimestamp: lead.smsConsentTimestamp,
      smsConsentIP: lead.smsConsentIP, submittedAt: lead.submittedAt,
      ...(isOptionsFlow ? { primaryConstraint: lead.primaryConstraint,
        funnelVisitId: lead.funnelVisitId, sellerAuthority: lead.sellerAuthority,
        tcpaConsented: lead.tcpaConsented } : {}),
    }

    if (isOptionsFlow) {
      // QA marks only suppress ad measurement. All validation and intake protections stay intact.
      const internalQa = isSellerMeasurementQa(body)
      const metaInput: MetaLeadInput = {
        submissionId: body.submissionId!, occurredAt: lead.submittedAt, internalQa,
        // Keep the inquiry and its review route. Only accepted local-area choices
        // may count as a positive Meta Lead; browser eligibility uses this same config.
        leadEligible: !isStrictMetaFlow || Boolean(metaArea),
        host: request.headers.get('host') || '',
        choice: body.metaMeasurement && typeof body.metaMeasurement === 'object' && !Array.isArray(body.metaMeasurement)
          ? body.metaMeasurement : undefined,
        globalPrivacyControl: request.headers.get('sec-gpc') === '1' || request.headers.get('dnt') === '1',
        ip, userAgent: request.headers.get('user-agent') || '',
      }
      const metaConfig = isStrictMetaFlow ? metaMeasurementConfig(metaInput) : undefined
      let receipt
      try {
        receipt = await withOptionsTimeout(recordDominionOptionsLeadSubmission(controlInput, body.submissionId!, { internalQa,
          ...(isStrictMetaFlow ? {
            metaSellerAssessment: { ...strictMetaQualification!, tier: metaSellerFollowUpTier(strictMetaQualification!), humanQualified: false,
              ...(isScreeningFlow ? {screeningVersion:SCREENING_VERSION,screeningAnswers:verifiedScreeningAnswers,screeningSummary:cleanText(body.message || '')} : {}),
            },
            metaMeasurement: { consent: hasMetaMeasurementPermission(metaInput.choice) && !metaInput.globalPrivacyControl,
              consentVersion: META_MEASUREMENT_CONSENT_VERSION },
            metaFeedback: !metaConfig?.skipped && metaConfig?.mode==='production'
              ? buildMetaFeedbackContext({choice:metaInput.choice,token:body.metaPrivacyToken,internalQa,globalPrivacyControl:metaInput.globalPrivacyControl===true}) : undefined,
            metaConversion: metaConfig?.skipped || { status: 'pending' as const, measurementMode: metaConfig?.mode || 'disabled', eventId: metaConfig!.eventId! },
          } : {}),
        }),
          5000, 'seller-options receipt')
      } catch (error) {
        if (error instanceof DominionOptionsSubmissionConflictError) {
          return optionsFailure('These details differ from the saved submission. Please call us to confirm any changes.', 409)
        }
        console.error('[OPTIONS RECEIPT UNCONFIRMED]')
        return optionsFailure(`We could not confirm your submission. Please call or text us at ${SITE.phone}.`, 503)
      }

      // A retry may withdraw permission after an earlier request committed but its
      // response was lost. Keep the inquiry idempotent while honoring that change.
      if (isStrictMetaFlow && receipt.duplicate &&
        (!hasMetaMeasurementPermission(metaInput.choice) || metaInput.globalPrivacyControl) &&
        typeof body.metaPrivacyToken==='string' && /^[a-f0-9]{64}$/.test(body.metaPrivacyToken)) {
        const withdrawn=await withdrawMetaFeedbackPermission(body.submissionId!,body.metaPrivacyToken)
        if(!withdrawn)return NextResponse.json({success:false,accepted:true,controlRecorded:true,
          receiptId:String(receipt.record.id),duplicate:true,metaPrivacyUpdateRequired:true,
          error:'Your inquiry is saved. We could not save your updated Meta privacy choice. Please retry.'},{status:503})
      }
      let deliveryStatus = dominionOptionsDeliveryStatus(receipt.record.optionsReceipt?.delivery)
      let teamAlertReady = receipt.record.optionsReceipt?.delivery?.lazarus?.status === 'provider_accepted'
      if (!receipt.duplicate) {
        // Keep existing operator email and create-only intake. Team-only alert
        // texts below never enroll or message a seller.
        const receiptId = String(receipt.record.id)
        const funnelVisitId = lead.funnelVisitId
        const submissionId = lead.submissionId!
        const conversionTask: Promise<OpenAIConversionOutcome> = isStrictMetaFlow
          ? Promise.resolve({ status: 'skipped', referenceId: 'not_openai_campaign', measurementMode: 'disabled' })
          : withOptionsTimeout(reportAndRecordOpenAIConversion({
            internalQa,
            submissionId,
            funnelVisitId,
            occurredAt: lead.submittedAt,
            leadReceiptId: receiptId,
            oppref: lead.adAttribution.oppref,
            obref: lead.openaiObref,
            adAttribution: lead.adAttribution,
          }), 5000, 'OpenAI lead conversion')
        const deliveryTasks: Array<Promise<DominionDeliveryOutcome>> = [
          withOptionsTimeout(sendEmailNotification(lead), 5000, 'options email notification'),
          withOptionsTimeout(forwardToLazarus(lead), 5000, 'options lazarus forward'),
          conversionTask,
        ]
        if (funnelVisitId && !(isStrictMetaFlow && internalQa) && (!body.screeningJourney || journey)) {
          deliveryTasks.push(
            withOptionsTimeout((isStrictMetaFlow
              ? recordMetaSellerLeadAccepted({
                eventId: submissionId,
                visitId: funnelVisitId,
                occurredAt: lead.submittedAt,
                leadReceiptId: receiptId,
                variant: body.metaVariant === 'estate' || body.metaVariant === 'direct' ? body.metaVariant : 'repairs',
                adAttribution: {...lead.adAttribution,...(journey?journey.attribution:{})},
              })
              : recordOptionsFunnelMilestone({
                eventId: submissionId,
                visitId: funnelVisitId,
                eventType: 'lead_accepted',
                detail: internalQa ? 'internal_qa' : 'unmarked',
                occurredAt: lead.submittedAt,
                leadReceiptId: receiptId,
                adAttribution: lead.adAttribution,
              })).then(() => ({ status: 'provider_accepted' as const })), 3000, 'seller funnel lead acceptance'),
          )
        }
        const metaDeliveryIndex = deliveryTasks.length
        if (isStrictMetaFlow) deliveryTasks.push(reportMetaLead(metaInput))
        const deliveries = await Promise.allSettled(deliveryTasks)
        const delivery: DominionDeliveryMap = {
          email: settledDelivery(deliveries[0]), lazarus: settledDelivery(deliveries[1]),
          // This legacy carrier-gateway field is separate from the durable
          // Twilio team-alert receipts and must not be read as their status.
          teamSms: { status: 'skipped', referenceId:'legacy_gateway_skipped;see_dominion_seller_team_alerts' }, sentinel: { status: 'skipped' }, mailchimp: { status: 'skipped' },
        }
        teamAlertReady = delivery.lazarus.status === 'provider_accepted'
        if (funnelVisitId && !(isStrictMetaFlow && internalQa) && deliveries[3]?.status === 'rejected') {
          console.error('[SELLER FUNNEL ACCEPTANCE EVENT ERROR]', { receiptId })
        }
        if (deliveries[2]?.status === 'fulfilled') {
          const conversion = deliveries[2].value as DominionDeliveryOutcome
          if (conversion.status === 'failed' || conversion.status === 'outcome_unknown') {
            console.error('[OPENAI LEAD CONVERSION NEEDS REVIEW]', {
              receiptId,
              referenceId: conversion.referenceId || null,
            })
          }
        } else if (deliveries[2]?.status === 'rejected') {
          console.error('[OPENAI LEAD CONVERSION OUTCOME UNKNOWN]', { receiptId })
        }
        deliveryStatus = dominionOptionsDeliveryStatus(delivery)
        try {
          const conversion = deliveries[2]?.status === 'fulfilled'
            ? deliveries[2].value as OpenAIConversionOutcome
            : { status: 'outcome_unknown' as const, referenceId: 'task_timeout_unknown',
              measurementMode: internalQa ? 'qa' as const :
                process.env.OPENAI_ADS_CONVERSIONS_VALIDATE_ONLY === 'true' ? 'validation' as const : 'production' as const }
          const metaResult = isStrictMetaFlow ? deliveries[metaDeliveryIndex] : undefined
          const metaConversion: MetaConversionOutcome | undefined = metaResult?.status === 'fulfilled'
            ? metaResult.value as MetaConversionOutcome
            : isStrictMetaFlow ? { status: 'outcome_unknown', referenceId: 'task_unknown',
              measurementMode: metaConfig?.mode || 'disabled', eventId: metaConfig?.eventId || metaConfig?.skipped?.eventId || '' } : undefined
          await withOptionsTimeout(recordDominionOptionsDelivery(receipt, delivery, conversion, metaConversion), 3000, 'delivery outcome record')
        } catch {
          // The initial durable pending envelope remains a reconciliation item.
          deliveryStatus = 'needs_review'
          console.error('[OPTIONS DELIVERY RECONCILIATION REQUIRED]', { receiptId: String(receipt.record.id) })
        }
        if (deliveryStatus === 'needs_review') {
          console.error('[OPTIONS DELIVERY NEEDS REVIEW]', { receiptId: String(receipt.record.id) })
        }
      }

      if (isStrictMetaFlow && lead.landingPage === '/sell/property-check') {
        try {
          if (await queueTeamLeadAlerts({ submissionId:lead.submissionId!,
            receivedAt:receipt.record.optionsReceipt?.receivedAt || receipt.record.createdAt || '', internalQa, crmReady:teamAlertReady })) {
            after(async () => { try { await dispatchTeamLeadAlerts(lead.submissionId!) } catch { console.error('[TEAM ALERT NEEDS REVIEW]',{receiptId:String(receipt.record.id)}) } })
          }
        } catch { console.error('[TEAM ALERT QUEUE NEEDS REVIEW]',{receiptId:String(receipt.record.id)}) }
      }

      // Saved inquiry is not a delivered notification or a qualified seller.
      const acceptedResponse = NextResponse.json({ success: true, accepted: true, controlRecorded: true,
        receiptId: String(receipt.record.id), duplicate: receipt.duplicate, deliveryStatus,
        metaBrowserEligible: isStrictMetaFlow && !receipt.duplicate && !metaConfig?.skipped && metaConfig?.mode === 'production',
        ...(isStrictMetaFlow ? { metaEventId: metaConfig?.eventId || metaConfig?.skipped?.eventId } : {}),
        openaiBrowserEligible: !receipt.duplicate && !internalQa &&
          !isStrictMetaFlow &&
          receipt.record.optionsReceipt?.measurementClass !== 'internal_qa' &&
          process.env.OPENAI_ADS_CONVERSIONS_VALIDATE_ONLY !== 'true',
        message: 'Your inquiry has been recorded.' })
      // The clean confirmation URL has no fbclid. Preserve only the consented
      // formatted click cookie so browser and server can match the same ad click.
      const fbc = isStrictMetaFlow && !receipt.duplicate && !metaConfig?.skipped
        ? normalizeMetaClickCookie(metaInput.choice?.fbc) : undefined
      const existingFbc = request.headers.get('cookie')?.split(';').map((value) => value.trim())
        .find((value) => value.startsWith('_fbc='))?.slice(5)
      if (fbc && fbc !== existingFbc) {
        acceptedResponse.headers.append('Set-Cookie', `_fbc=${fbc}; Domain=dominionhomedeals.com; Path=/; Max-Age=7776000; Secure; SameSite=Lax`)
      }
      return acceptedResponse
    }

    let callback: Awaited<ReturnType<typeof claimHomeCallback>> | null = null
    try {
      callback = homeCallback ? await withOptionsTimeout(
      claimHomeCallback(controlInput,body.submissionId!),4000,'callback receipt') : null
    } catch (error) {
      const status = error instanceof DominionOptionsSubmissionConflictError ? 409 : 503
      return NextResponse.json({success:false,controlRecorded:false,teamAccepted:false},{status})
    }
    if (callback?.duplicate) {
      return NextResponse.json({success:callback.accepted,duplicate:true,
        controlRecorded:true,teamAccepted:callback.accepted})
    }

    // Give callback providers the same window as the parallel team alert.
    // A late reply is unknown and must never cause an automatic replay.
    const sideEffectPromises = [
      lead.homeCallback ? withOptionsTimeout(sendEmailNotification(lead), 3500, 'callback email notification') :
        withTimeout(sendEmailNotification(lead), 1500, 'email notification'),
      withTimeout(sendSmsNotification(lead), 3500, 'sms notification'),
      isListingInquiry(lead) ? Promise.resolve() : withTimeout(forwardToSentinel(lead), 1500, 'sentinel forward'),
      isListingInquiry(lead) ? Promise.resolve({status:'skipped' as const}) :
        lead.homeCallback ? withOptionsTimeout(forwardToLazarus(lead), 3500, 'callback lazarus forward') :
        withTimeout(forwardToLazarus(lead), 1500, 'lazarus forward'),
      isListingInquiry(lead) ? Promise.resolve() : withTimeout(syncSellerLeadToMailchimp(lead), 1500, 'mailchimp seller sync'),
      callback ? Promise.resolve({recorded:true}) : withTimeout(recordDominionLeadSubmission(controlInput), 1500, 'lead control write'),
    ] as const

    const sideEffects = await Promise.allSettled(sideEffectPromises)

    const controlWrite = sideEffects[sideEffects.length - 1]
    if (controlWrite?.status === 'rejected') {
      console.error('[LEAD CONTROL ERROR]', {
        message:
          controlWrite.reason instanceof Error
            ? controlWrite.reason.message
            : String(controlWrite.reason || 'Unknown Dominion lead control failure.'),
        submittedAt: lead.submittedAt,
        seller: `${lead.firstName} ${lead.lastName}`.trim(),
        property: `${lead.address}, ${lead.city}, ${lead.state} ${lead.zip}`.trim(),
      })
    }

    if (lead.homeCallback) {
      const delivery = { email: settledDelivery(sideEffects[0]), lazarus: settledDelivery(sideEffects[3]) }
      const teamAccepted = Object.values(delivery).some(result => result.status === 'provider_accepted')
      if (!callback) {
        // General intake still delivers without the optional receipt store. Never
        // report a recorded receipt when only a provider acknowledged the request.
        return NextResponse.json({success:teamAccepted,
          controlRecorded:cachedSellerForm && controlWrite?.status === 'fulfilled' && controlWrite.value != null,
          deliveryConfirmed:teamAccepted, teamAccepted})
      }
      try {
        await withOptionsTimeout(callback.finish(teamAccepted, delivery), 2000, 'save callback outcome')
      } catch {
        console.error('[CALLBACK] Outcome needs reconciliation', { submissionId: body.submissionId, delivery })
      }
      return NextResponse.json({ success: teamAccepted, controlRecorded: true, teamAccepted })
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you! One of our team members will reach out within 24 hours.',
      controlRecorded: controlWrite?.status !== 'rejected',
    })
  } catch (err) {
    console.error('[LEAD API ERROR]', err)
    if (isOptionsFlow) return optionsFailure(`We could not confirm your submission. Please call or text us at ${SITE.phone}.`, 500)
    return NextResponse.json(
      { error: `Something went wrong. Please call or text us at ${SITE.phone}.` },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ status: 'ok', endpoint: '/api/leads' })
}
