'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { requestId } from '@/components/seller-home/entry'
import { GOOGLE_ADS_CONVERSION_ID, GOOGLE_ADS_LEAD_FORM_LABEL } from '@/lib/tracking'
import { formatSellerPhone } from '@/lib/seller-phone-input'
import { propertyAddress } from '@/components/seller-home/location'
import { trackFormStep, trackLeadFormSubmission, trackOpenAILeadCreated } from '@/lib/tracking'
import {
  getSellerFunnelVisitId,
  isInternalQaSession,
  readOpenAIBrowserReference,
  readSellerAttribution,
  trackSellerFunnelEvent,
} from '@/lib/seller-funnel-tracking'
import { SITE, SMS_CONSENT_TEXT, SMS_CTA_DISCLOSURE } from '@/lib/constants'

type Stage = 'address' | 'name' | 'phone' | 'details'

interface FormData {
  address: string
  fullName: string
  phone: string
  email: string
  primaryConstraint: string
  sellerAuthority: string
  condition: string
  timeline: string
  smsConsent: boolean
  honeypot: string
  utmSource: string
  utmMedium: string
  utmCampaign: string
  utmTerm: string
  utmContent: string
  gclid: string
  oppref: string
  funnelVisitId: string
  landingPage: string
  city: string
  state: string
  zip: string
}

const initialFormData: FormData = {
  address: '',
  fullName: '',
  phone: '',
  email: '',
  primaryConstraint: '',
  sellerAuthority: '',
  condition: '',
  timeline: '',
  smsConsent: false,
  honeypot: '',
  utmSource: '',
  utmMedium: '',
  utmCampaign: '',
  utmTerm: '',
  utmContent: '',
  gclid: '',
  oppref: '',
  funnelVisitId: '',
  landingPage: '',
  city: '',
  state: '',
  zip: '',
}

const standardStages: Stage[] = ['address', 'name', 'phone', 'details']
const callbackStages: Stage[] = ['address', 'details']

const conditionOptions = [
  'Great shape',
  'Minor repairs',
  'Needs work',
  'Major issues',
] as const

const timelineOptions = [
  'ASAP',
  '2-4 weeks',
  '1-3 months',
  'Just exploring',
] as const

const primaryConstraintOptions = [
  'Maximize my realistic net',
  'Avoid repairs or cleanout',
  'Find a buyer who will follow through',
  'Gain time for moving or occupants',
  'Compare listing with selling as-is',
  'Something else',
] as const

function SmsDisclosure() {
  return <div className="mt-4 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-[13px] leading-relaxed text-ink-500">
    {SMS_CTA_DISCLOSURE}{' '}
    <Link href="/privacy#sms-terms" className="font-semibold underline hover:text-ink-700">Privacy Policy</Link>{' '}
    and{' '}<Link href="/terms" className="font-semibold underline hover:text-ink-700">Terms</Link>.
  </div>
}

function SmsConsentCheckbox({
  checked,
  onChange,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <div className="rounded-2xl border border-forest-200 bg-forest-50 px-4 py-4">
      <label htmlFor="smsConsent" className="flex cursor-pointer items-start gap-3">
        <input
          id="smsConsent"
          name="smsConsent"
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 rounded border-stone-300 text-forest-600 focus:ring-forest-400"
        />
        <span className="text-[13px] leading-relaxed text-ink-600">
          {SMS_CONSENT_TEXT} See our{' '}
          <Link href="/privacy#sms-terms" className="font-semibold underline hover:text-ink-700">
            Privacy Policy
          </Link>{' '}
          and{' '}
          <Link href="/terms" className="font-semibold underline hover:text-ink-700">
            Terms
          </Link>
          .
        </span>
      </label>
    </div>
  )
}

function splitFullName(fullName: string) {
  const trimmed = fullName.trim()
  if (!trimmed) {
    return { firstName: '', lastName: '' }
  }

  const parts = trimmed.split(/\s+/)
  return {
    firstName: parts[0] || '',
    lastName: parts.slice(1).join(' '),
  }
}

// Keep the raw input editable. Only format complete North American numbers.
function callbackPhone(value: string) {
  const compact = value.replace(/[\s().-]/g, '')
  if (!/^(?:\+?1)?[2-9]\d{2}[2-9]\d{6}$/.test(compact)) return ''
  return formatSellerPhone(compact)
}

function inferCityStateZip(address: string) {
  const normalizedAddress = address.trim().replace(/[,\s]+(?:USA?|United States)$/i, '')
  const parsed = propertyAddress(normalizedAddress)
  if (parsed) return { city: parsed.city, state: parsed.state, zip: parsed.zip.slice(0, 5) }
  // Read the state at the end of the address, never from a street direction.
  const locationMatch = normalizedAddress.match(
    /(?:,\s*|\s+)(WA|ID|Washington|Idaho)(?:[\s,]+(\d{5})(?:-\d{4})?)?\s*$/i
  )
  const stateName = locationMatch?.[1]?.toUpperCase() || ''
  const beforeState = locationMatch
    ? normalizedAddress.slice(0, locationMatch.index).replace(/,\s*$/, '')
    : ''
  const cityMatch = beforeState.match(/,\s*([a-z][a-z .'’-]+)$/i)

  return {
    city: cityMatch?.[1]?.trim() || '',
    state: stateName === 'WA' || stateName === 'WASHINGTON'
      ? 'WA'
      : stateName === 'ID' || stateName === 'IDAHO' ? 'ID' : '',
    zip: locationMatch?.[2] || '',
  }
}

interface LeadFormProps {
  intro?: string
  addressLabel?: string
  submitLabel?: string
  requirePropertyState?: boolean
  submissionFlow?: 'seller_options_v1'
  deadlineFocused?: boolean
}

interface OptionsReceipt {
  receiptId: string
  duplicate: boolean
}

function acceptedOptionsReceipt(responseOk: boolean, value: unknown): OptionsReceipt | null {
  if (!responseOk || !value || typeof value !== 'object' || Array.isArray(value)) return null
  const data = value as Record<string, unknown>
  if (
    data.success !== true || data.accepted !== true || data.controlRecorded !== true ||
    typeof data.receiptId !== 'string' || !data.receiptId.trim() ||
    typeof data.duplicate !== 'boolean'
  ) return null
  return { receiptId: data.receiptId.trim(), duplicate: data.duplicate }
}

function hasSellerAuthority(value: string) {
  return value === 'owner' || value === 'authorized_representative'
}

export function LeadForm({
  intro = 'Ask Logan to call about your house.',
  addressLabel = "What's the property address?",
  submitLabel = 'Request a call from Logan',
  requirePropertyState = true,
  submissionFlow,
  deadlineFocused = false,
}: LeadFormProps = {}) {
  const isSellerOptions = submissionFlow === 'seller_options_v1'
  const isDeadline = isSellerOptions && deadlineFocused
  const twoSteps = !isSellerOptions || isDeadline
  const stages = twoSteps ? callbackStages : standardStages
  const [received, setReceived] = useState(false)
  const [checkFields, setCheckFields] = useState(false)
  const [showOptional, setShowOptional] = useState(false)
  const [uncertain, setUncertain] = useState(false)
  const alertElement = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState<Stage>('address')
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [optionsReceipt, setOptionsReceipt] = useState<OptionsReceipt | null>(null)
  const submissionLock = useRef(false)
  const optionsAttempt = useRef<{ fingerprint: string; body: string; submissionId: string } | null>(null)
  const receiptElement = useRef<HTMLDivElement>(null)
  const stepHeading = useRef<HTMLHeadingElement>(null)
  const formFocused = useRef(false)
  const inputStartedStages = useRef(new Set<Stage>())

  useEffect(() => {
    if (optionsReceipt || received) receiptElement.current?.focus()
  }, [optionsReceipt, received])

  useEffect(() => {
    if (stage !== 'address') {
      stepHeading.current?.focus({preventScroll:true})
      stepHeading.current?.scrollIntoView({block:'start'})
    }
  }, [stage])

  useEffect(() => {
    if (errorMessage && !isSubmitting) {
      alertElement.current?.focus({preventScroll:true})
      alertElement.current?.scrollIntoView({block:'center'})
    }
  }, [errorMessage, isSubmitting])

  useEffect(() => {
    if (typeof window === 'undefined') return

    const params = new URLSearchParams(window.location.search)
    const gclidFromQuery = params.get('gclid') || ''
    const opprefFromQuery = params.get('oppref') || ''
    const sellerAttribution = isSellerOptions ? readSellerAttribution() : {}
    let storedGclid = ''

    try {
      if (!isSellerOptions) {
        storedGclid = localStorage.getItem('gclid') || ''
      }
    } catch (error) {}

    setFormData((prev) => ({
      ...prev,
      utmSource: params.get('utm_source') || '',
      utmMedium: params.get('utm_medium') || '',
      utmCampaign: params.get('utm_campaign') || '',
      utmTerm: params.get('utm_term') || '',
      utmContent: params.get('utm_content') || '',
      gclid: isSellerOptions ? sellerAttribution.gclid || gclidFromQuery : gclidFromQuery || storedGclid || '',
      oppref: isSellerOptions ? sellerAttribution.oppref || opprefFromQuery : '',
      funnelVisitId: isSellerOptions ? getSellerFunnelVisitId() : '',
      landingPage: window.location.pathname + window.location.search,
    }))
  }, [isSellerOptions])

  const updateField = (field: keyof FormData, value: string | boolean) => {
    if (submissionLock.current || uncertain) return
    if (isSellerOptions && field !== 'honeypot' && field !== 'smsConsent' &&
      !inputStartedStages.current.has(stage) && typeof value === 'string' && value.length > 0) {
      inputStartedStages.current.add(stage)
      trackSellerFunnelEvent('input_started', { stage, onceKey: `input_started:${stage}` })
    }
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const trackValidationFailure = (detail: string) => {
    if (!isSellerOptions) return
    trackSellerFunnelEvent('validation_failed', { stage, detail })
  }

  const canContinueCurrentStage = () => {
    switch (stage) {
      case 'address':
        return formData.address.trim().length >= 6 && (
          !requirePropertyState || (isSellerOptions
            ? Boolean(inferCityStateZip(formData.address).state)
            : Boolean(propertyAddress(formData.address.trim().replace(/[,\s]+(?:USA?|United States)$/i, ''))))
        )
      case 'name':
        return formData.fullName.trim().length >= 2
      case 'phone':
        return Boolean(callbackPhone(formData.phone))
      case 'details':
        return (
          (!twoSteps || (formData.fullName.trim().length >= 2 && Boolean(callbackPhone(formData.phone)))) &&
          (!isSellerOptions || hasSellerAuthority(formData.sellerAuthority)) && (
            !formData.email.trim() ||
            /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
          )
        )
      default:
        return false
    }
  }

  const advanceStage = () => {
    const currentIndex = stages.indexOf(stage)
    const nextStage = stages[currentIndex + 1]
    if (!nextStage) return

    if (isSellerOptions) {
      trackSellerFunnelEvent('step_completed', { stage, onceKey: `step_completed:${stage}` })
    }
    trackFormStep(currentIndex + 2, nextStage)
    setCheckFields(false)
    setStage(nextStage)
  }

  const goBack = () => {
    if (submissionLock.current || uncertain) return
    const currentIndex = stages.indexOf(stage)
    const previousStage = stages[currentIndex - 1]
    if (!previousStage) return
    setCheckFields(false)
    setStage(previousStage)
    if (previousStage === 'address') requestAnimationFrame(() => document.getElementById('address')?.focus())
  }

  const submitLead = async () => {
    if (isSubmitting || submissionLock.current || uncertain) return
    if (isSellerOptions && isInternalQaSession()) {
      setErrorMessage('Internal QA mode: this test submission was intentionally not sent.')
      return
    }

    const inferredAddressParts = inferCityStateZip(formData.address)
    if (requirePropertyState && !inferredAddressParts.state) {
      trackValidationFailure('state_missing')
      setErrorMessage('Please include WA or ID in the property address.')
      setStage('address')
      return
    }
    if (isSellerOptions && !hasSellerAuthority(formData.sellerAuthority)) {
      trackValidationFailure('authority_missing')
      setErrorMessage('Please select your role with the property.')
      setStage('details')
      return
    }

    submissionLock.current = true
    setIsSubmitting(true)
    setErrorMessage('')

    const { firstName, lastName } = splitFullName(formData.fullName)
    const propertyState = inferredAddressParts.state
    const submittedAt = new Date().toISOString()
    const smsConsentTimestamp = formData.smsConsent ? submittedAt : null
    const receiptError = "We couldn't confirm receipt. Your entries are still here. Please try again or call " + SITE.phone + "."
    let accepted = false
    let optionsSubmissionId = ''
    let callbackId = ''
    let timeout: number | undefined
    const unconfirmed = 'We couldn’t confirm your request. Your answers are still here. Please call Logan to check.'

    try {
      const leadPayload = {
        address: formData.address.trim(),
        city: formData.city || inferredAddressParts.city,
        state: propertyState,
        zip: formData.zip || inferredAddressParts.zip,
        condition: formData.condition,
        timeline: formData.timeline,
        firstName,
        lastName,
        phone: callbackPhone(formData.phone),
        email: formData.email.trim(),
        tcpaConsent: false,
        tcpaTimestamp: null,
        sms_consent: formData.smsConsent,
        sms_consent_timestamp: smsConsentTimestamp,
        smsOptIn: formData.smsConsent,
        smsOptInTimestamp: smsConsentTimestamp,
        honeypot: formData.honeypot,
        source: 'website',
        landingPage: formData.landingPage,
        utmSource: formData.utmSource,
        utmMedium: formData.utmMedium,
        utmCampaign: formData.utmCampaign,
        utmTerm: formData.utmTerm,
        utmContent: formData.utmContent,
        gclid: formData.gclid,
      }
      if (!isSellerOptions) {
        callbackId = await requestId([
          leadPayload.phone.replace(/\D/g, ''), leadPayload.address.toLowerCase().replace(/[,\s]+/g, ' ').trim(),
          formData.fullName.trim().toLowerCase(), '', '', String(formData.smsConsent),
          formData.email.trim().toLowerCase(), formData.timeline, formData.condition, 'site',
        ])
      }
      // Use the same verified team acknowledgment and retry handling as the homepage.
      let body = JSON.stringify(isSellerOptions ? leadPayload : {
        ...leadPayload, submissionId: callbackId, homeCallback: true,
        landingPage: formData.landingPage || window.location.pathname,
      })
      let trackingLandingPage = formData.landingPage

      if (isSellerOptions) {
        const sellerAttribution = readSellerAttribution()
        const optionsPayload = {
          ...leadPayload,
          primaryConstraint: formData.primaryConstraint,
          submissionFlow: 'seller_options_v1',
          sellerAuthority: formData.sellerAuthority,
          oppref: sellerAttribution.oppref || '',
          gclid: sellerAttribution.gclid || '',
          utmSource: sellerAttribution.utm_source || '',
          utmMedium: sellerAttribution.utm_medium || '',
          utmCampaign: sellerAttribution.utm_campaign || '',
          utmTerm: sellerAttribution.utm_term || '',
          utmContent: sellerAttribution.utm_content || '',
          openaiObref: readOpenAIBrowserReference(),
          funnelVisitId: getSellerFunnelVisitId(),
          adAttribution: sellerAttribution,
          landingPage: window.location.pathname + window.location.search,
        }
        trackingLandingPage = optionsPayload.landingPage
        // Keep the exact request, including consent times, for an identical retry.
        // Journey rotation, attribution and generated times must not turn an
        // ambiguous response into a second lead. Only seller-input changes do.
        const fingerprint = JSON.stringify({
          address: optionsPayload.address,
          city: optionsPayload.city,
          state: optionsPayload.state,
          zip: optionsPayload.zip,
          condition: optionsPayload.condition,
          timeline: optionsPayload.timeline,
          firstName: optionsPayload.firstName,
          lastName: optionsPayload.lastName,
          phone: optionsPayload.phone,
          email: optionsPayload.email,
          smsConsent: optionsPayload.sms_consent,
          primaryConstraint: optionsPayload.primaryConstraint,
          sellerAuthority: optionsPayload.sellerAuthority,
          honeypot: optionsPayload.honeypot,
        })
        if (!optionsAttempt.current || optionsAttempt.current.fingerprint !== fingerprint) {
          const submissionId = crypto.randomUUID()
          optionsAttempt.current = {
            fingerprint,
            submissionId,
            body: JSON.stringify({ ...optionsPayload, submissionId }),
          }
        }
        optionsSubmissionId = optionsAttempt.current.submissionId
        body = optionsAttempt.current.body
        trackingLandingPage = JSON.parse(body).landingPage
      }

      const controller = !isSellerOptions ? new AbortController() : null
      if (controller) timeout = window.setTimeout(() => controller.abort(), 18000)
      const response = await fetch('/api/leads', {
        ...(controller ? { signal: controller.signal } : {}),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      })
      const data = await response.json()
      const receipt = isSellerOptions && !formData.honeypot
        ? acceptedOptionsReceipt(response.ok, data)
        : null

      const confirmedCallback = response.ok && !formData.honeypot && data?.success === true &&
        data.teamAccepted === true && (data.controlRecorded === true || data.deliveryConfirmed === true)
      if (isSellerOptions ? !receipt : !confirmedCallback) {
        if (isSellerOptions) {
          trackSellerFunnelEvent('submit_failed', {
            stage: 'details',
            detail: response.status >= 500 ? 'server_error' : 'receipt_unconfirmed',
          })
        }
        setErrorMessage(isSellerOptions
          ? (typeof data?.error === 'string' && data.error ? data.error : receiptError)
          : unconfirmed)
        if (!isSellerOptions) setUncertain(true)
        return
      }

      accepted = true
      if (receipt) setOptionsReceipt(receipt)
      else setReceived(true)

      if (isSellerOptions ? receipt?.duplicate === false : data.duplicate !== true) {
        try {
          trackLeadFormSubmission({
            landingPage: trackingLandingPage,
            utmSource: formData.utmSource,
            utmMedium: formData.utmMedium,
            utmCampaign: formData.utmCampaign,
            propertyCity: formData.city || inferredAddressParts.city,
            propertyState,
            // The exact deadline belongs in the protected inquiry, not analytics.
            sellerTimeline: isDeadline ? 'Not provided' : formData.timeline || 'Not provided',
            propertyCondition: formData.condition || 'Not provided',
          })
          if (!isSellerOptions && callbackId && !window.__dominionAnalyticsBlocked?.() && !window.__dominionAdsTrackingBlocked?.()) {
            window.gtag?.('event', 'conversion', {
              send_to: GOOGLE_ADS_CONVERSION_ID + '/' + GOOGLE_ADS_LEAD_FORM_LABEL,
              transaction_id: callbackId,
              value: 1.0,
              currency: 'USD',
            })
          }
          if (isSellerOptions && optionsSubmissionId && data.openaiBrowserEligible === true) {
            trackOpenAILeadCreated(optionsSubmissionId)
          }
        } catch {
          // Measurement must never turn an accepted request into a retry.
        }
      }
    } catch (error) {
      if (isSellerOptions) {
        trackSellerFunnelEvent('submit_failed', { stage: 'details', detail: 'network_error' })
      }
      setErrorMessage(isSellerOptions ? receiptError : unconfirmed)
      if (!isSellerOptions) setUncertain(true)
    } finally {
      if (timeout !== undefined) window.clearTimeout(timeout)
      setIsSubmitting(false)
      if (!accepted) submissionLock.current = false
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (uncertain || submissionLock.current) return
    if (!canContinueCurrentStage()) {
      if (stage === 'details' && formData.email.trim()) setShowOptional(true)
      setCheckFields(true)
      const form = event.currentTarget
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      return
    }

    if (stage === 'details') {
      if (isSellerOptions) trackSellerFunnelEvent('submit_attempted', { stage: 'details' })
      await submitLead()
      return
    }

    advanceStage()
  }

  const progressIndex = stages.indexOf(stage)

  const addressInvalid = stage === 'address' && checkFields && !canContinueCurrentStage()
  const nameInvalid = checkFields && formData.fullName.trim().length < 2
  const phoneInvalid = checkFields && !callbackPhone(formData.phone)
  const emailInvalid = checkFields && Boolean(formData.email.trim()) && !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
  const phoneLink = 'tel:+1' + SITE.phone.replace(/\D/g, '')
  if (received) return (
    <div ref={receiptElement} role="status" tabIndex={-1} className="scroll-mt-24 rounded-3xl border border-forest-200 bg-white p-6 text-ink-600">
      <h2 className="font-display text-3xl">We received your request.</h2>
      <p className="my-4">Logan usually calls back Monday through Saturday from 7 am to 8 pm Pacific. Sundays are limited.</p>
      <a className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-[#f5ad1b] px-4 py-3 text-center font-bold text-[#163827]" href={phoneLink}>Call Logan at {SITE.phone}</a>
    </div>
  )

  if (isSellerOptions && optionsReceipt) {
    return (
      <div
        ref={receiptElement}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        aria-labelledby="seller-options-receipt-heading"
        className="rounded-[28px] border border-forest-200 bg-white p-6 shadow-soft sm:p-8"
      >
        <p className="text-sm font-semibold text-forest-600">Inquiry received</p>
        <h2 id="seller-options-receipt-heading" className="mt-3 font-display text-3xl text-ink-600">
          {isDeadline ? 'Your inquiry has been recorded.' : 'Thanks for telling us about your house.'}
        </h2>
        <p className="mt-4 leading-relaxed text-ink-400">
          {optionsReceipt.duplicate
            ? 'We already have this inquiry. You do not need to submit it again.'
            : isDeadline ? '' : 'Your inquiry has been recorded.'}
          {' '}{isDeadline ? 'The next step is a conversation about the house and your timing.' : 'The next step is a conversation about the house, what matters to you, and which selling paths may fit.'}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink-400">
          This receipt confirms your inquiry, not an offer or {isDeadline ? 'a confirmed closing date.' : 'a confirmed sale.'}
          There is no obligation to accept an offer.
        </p>
        <p className="mt-5 break-all text-xs text-ink-400">Reference: {optionsReceipt.receiptId}</p>
        <a href={`tel:${SITE.phone.replace(/\D/g, '')}`} className="btn-secondary mt-6">
          Call {SITE.phone}
        </a>
      </div>
    )
  }

  return (
    <div className="min-w-0 rounded-[28px] border border-stone-200 bg-white p-5 shadow-soft sm:p-8">
      <noscript><style>{'[data-callback-form] { display: none }'}</style><p>To request a call without JavaScript, <a className="underline" href={phoneLink}>call Logan at {SITE.phone}</a>.</p></noscript>
      <p className="text-sm font-semibold text-forest-600">{isSellerOptions ? intro : `Step ${progressIndex + 1} of 2`}</p>
      <h2 ref={stepHeading} tabIndex={-1} className="mt-2 scroll-mt-24 font-display text-2xl text-ink-600">
        {twoSteps
          ? stage === 'address' ? (isDeadline ? '1. The house and your timing' : 'Which house is it?') : (isDeadline ? '2. How to reach you' : 'How can Logan reach you?')
          : `Step ${progressIndex + 1} of ${stages.length}`}
      </h2>
      {!isSellerOptions && <p className="mt-2 break-words text-sm text-ink-600">{stage === 'address' ? 'Next we’ll ask for your name and phone number. You can call Logan first if you prefer.' : formData.address}</p>}
      <div role="progressbar" aria-label="Request a call" aria-valuemin={1} aria-valuemax={stages.length} aria-valuenow={progressIndex + 1} aria-valuetext={`Step ${progressIndex + 1} of ${stages.length}`} className="mt-6 flex items-center justify-center gap-2.5">
        {stages.map((item, index) => (
          <span
            key={item}
            className={`h-2.5 rounded-full transition-all ${
              index <= progressIndex ? 'w-8 bg-forest-500' : 'w-2.5 bg-stone-200'
            }`}
          />
        ))}
      </div>

      {!twoSteps ? <div className="mt-6 rounded-2xl bg-stone-50 px-4 py-3 text-sm text-ink-400">
        {stage === 'address' && 'What is the property address?'}
        {stage === 'name' && `Property: ${formData.address}`}
        {stage === 'phone' && `Thanks, ${formData.fullName}. What is the best phone number?`}
        {stage === 'details' && (isSellerOptions
          ? 'Tell us your role with the property. The remaining details are optional.'
          : 'Optional details help us review the property, but your phone number is enough to get started.')}
      </div> : null}

      {!isDeadline && isSellerOptions ? <SmsDisclosure /> : null}

      <form
        data-callback-form=""
        method="post"
        onSubmit={handleSubmit}
        onFocusCapture={() => {
          if (!isSellerOptions || formFocused.current) return
          formFocused.current = true
          trackSellerFunnelEvent('form_focused', { stage, onceKey: 'form_focused' })
        }}
        aria-busy={isSubmitting || undefined}
        noValidate={!isSellerOptions}
        inert={isSubmitting || undefined}
        className="mt-5 space-y-4"
      >
        {stage === 'address' && (
          <div>
            <label htmlFor="address" className="mb-2 block text-sm font-semibold text-ink-500">
              {isSellerOptions ? addressLabel : 'Street address with city and state'}
            </label>
            <input
              id="address"
              name="address"
              type="text"
              required
              autoComplete="street-address"
              placeholder="123 Main St, Spokane, WA 99205"
              aria-invalid={addressInvalid}
              aria-describedby={requirePropertyState ? 'property-address-hint' : undefined}
              value={formData.address}
              onChange={(event) => updateField('address', event.target.value)}
              onBlur={() => {
                if (formData.address.trim().length < 6) trackValidationFailure('address_too_short')
                else if (requirePropertyState && !inferCityStateZip(formData.address).state) {
                  trackValidationFailure('state_missing')
                }
              }}
              className="w-full rounded-2xl scroll-mt-24 border border-stone-500 bg-stone-50 px-4 py-4 text-base text-ink-600 placeholder:text-stone-500 transition-colors focus:border-forest-400 focus:ring-forest-400"
            />
            {requirePropertyState ? (
              <div id="property-address-hint" className="mt-2 text-sm leading-relaxed text-ink-600">
                {addressInvalid ? <p role="alert">Include the house number and street. Add a comma before the city. Finish with WA or ID.</p>
                  : <p>Include WA or ID. ZIP is optional.</p>}
                {!isSellerOptions && !inferCityStateZip(formData.address).state && formData.address.trim().length >= 6 &&
                  !/[, ]+[A-Za-z]{2}(?:[ ,]+\d{5})?$/i.test(formData.address.trim()) &&
                  !/\d{5}(?:-\d{4})?$/.test(formData.address.trim()) && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {['WA','ID'].map(state => <button key={state} type="button"
                      className="min-h-[44px] rounded-xl border border-forest-500 px-4 font-semibold text-forest-700"
                      onClick={() => updateField('address', formData.address.trim().replace(/,+$/, '') + ', ' + state)}>Add {state}</button>)}
                  </div>
                )}
              </div>
            ) : null}
            {isDeadline ? <div className="mt-6">
              <label htmlFor="deadline" className="mb-2 block text-sm font-semibold text-ink-500">Is there a date you need the sale completed by? <span className="font-normal">(optional)</span></label>
              <input id="deadline" name="deadline" type="date"
                value={/^\d{4}-\d{2}-\d{2}$/.test(formData.timeline) ? formData.timeline : ''}
                onChange={(event) => updateField('timeline', event.target.value)}
                aria-describedby="deadline-hint"
                className="w-full min-w-0 rounded-2xl scroll-mt-24 border border-stone-500 bg-stone-50 px-4 py-4 text-base text-ink-600 focus:border-forest-400 focus:ring-forest-400" />
              <button type="button" aria-pressed={formData.timeline === 'No firm date'} onClick={() => updateField('timeline', formData.timeline === 'No firm date' ? '' : 'No firm date')}
                className={`mt-3 w-full rounded-2xl border px-4 py-3 text-left text-sm ${formData.timeline === 'No firm date' ? 'border-forest-500 bg-forest-50 text-forest-700' : 'border-stone-200 text-ink-500'}`}>I don&apos;t have a firm date</button>
              <p id="deadline-hint" className="mt-2 text-xs leading-relaxed text-ink-500">You can leave this blank. A requested date is not a confirmed closing date.</p>
            </div> : null}
          </div>
        )}

        {(stage === 'name' || (twoSteps && stage === 'details')) && (
          <div>
            <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-ink-500">
              What&apos;s your name?
            </label>
            <input
              aria-invalid={nameInvalid}
              aria-describedby={nameInvalid ? 'name-error' : undefined}
              id="fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              value={formData.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
              onBlur={() => {
                if (formData.fullName.trim().length < 2) trackValidationFailure('name_too_short')
              }}
              className="w-full rounded-2xl scroll-mt-24 border border-stone-500 bg-stone-50 px-4 py-4 text-base text-ink-600 placeholder:text-stone-500 transition-colors focus:border-forest-400 focus:ring-forest-400"
            />
            {nameInvalid && <p role="alert" id="name-error">Enter your name using at least two letters.</p>}
          </div>
        )}

        {(stage === 'phone' || (twoSteps && stage === 'details')) && (
          <div className="space-y-3">
            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-ink-500">
                What&apos;s the best phone number?
              </label>
              <input
                aria-invalid={phoneInvalid}
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="(509) 555-1234"
                value={formData.phone}
                aria-describedby="phone-hint"
                onChange={(event) => updateField('phone', event.target.value)}
                onBlur={() => {
                  const normalized = callbackPhone(formData.phone)
                  if (normalized) updateField('phone', normalized)
                  else trackValidationFailure('phone_invalid')
                }}
                className="w-full rounded-2xl scroll-mt-24 border border-stone-500 bg-stone-50 px-4 py-4 text-base text-ink-600 placeholder:text-stone-500 transition-colors focus:border-forest-400 focus:ring-forest-400"
              />
              <p id="phone-hint" className="mt-2 text-xs text-ink-500">
                {phoneInvalid ? <span role="alert">Check all 10 digits, including the area code. Leave out extensions.</span>
                  : 'Include the area code. You can start with +1.'}
              </p>
            </div>
            {!twoSteps ? <SmsConsentCheckbox
              checked={formData.smsConsent}
              onChange={(checked) => updateField('smsConsent', checked)}
            /> : null}
          </div>
        )}

        {stage === 'details' && (
          <div className="space-y-5">
            {isSellerOptions ? (
              <div>
                <label htmlFor="sellerAuthority" className="mb-2 block text-sm font-semibold text-ink-500">
                  What is your role with the property? (required)
                </label>
                <select
                  id="sellerAuthority"
                  name="sellerAuthority"
                  required
                  disabled={isSubmitting}
                  aria-describedby="seller-authority-hint"
                  value={formData.sellerAuthority}
                  onChange={(event) => updateField('sellerAuthority', event.target.value)}
                  onBlur={() => {
                    if (!hasSellerAuthority(formData.sellerAuthority)) trackValidationFailure('authority_missing')
                  }}
                  className="w-full rounded-2xl scroll-mt-24 border border-stone-500 bg-stone-50 px-4 py-4 text-base text-ink-600 focus:border-forest-400 focus:ring-forest-400"
                >
                  <option value="">Select your role</option>
                  <option value="owner">I own the property</option>
                  <option value="authorized_representative">I am authorized to represent the owner</option>
                </select>
                <p id="seller-authority-hint" className="mt-2 text-xs leading-relaxed text-ink-400">
                  This is your self-reported role. Ownership or authority may need to be verified before a sale.
                </p>
              </div>
            ) : null}

            {!isSellerOptions && <>
              <details className="rounded-xl border border-stone-300 px-3 text-sm text-ink-600">
                <summary className="min-h-[48px] cursor-pointer py-3.5 font-semibold">Optional text updates{formData.smsConsent ? ' · Selected' : ''}</summary>
                <SmsDisclosure />
                <div className="my-3"><SmsConsentCheckbox checked={formData.smsConsent} onChange={(checked) => updateField('smsConsent', checked)} /></div>
              </details>
              <button type="button" aria-expanded={showOptional} className="min-h-[44px] text-left text-sm font-semibold text-forest-700 underline"
                onClick={() => setShowOptional(open => !open)}>{showOptional ? 'Hide extra details' : 'Add email or house details (optional)'}</button>
            </>}
            <div hidden={!isSellerOptions && !showOptional} className="space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-ink-500">
                Optional: what&apos;s the best email for follow-up?
              </label>
              <input
                aria-invalid={emailInvalid}
                aria-describedby={emailInvalid ? 'email-error' : undefined}
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
                value={formData.email}
                onChange={(event) => updateField('email', event.target.value)}
                onBlur={() => {
                  if (formData.email.trim() && !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
                    trackValidationFailure('email_invalid')
                  }
                }}
                className="w-full rounded-2xl scroll-mt-24 border border-stone-500 bg-stone-50 px-4 py-4 text-base text-ink-600 placeholder:text-stone-500 transition-colors focus:border-forest-400 focus:ring-forest-400"
              />
              {emailInvalid && <p id="email-error" role="alert">Check the email address or leave it blank.</p>}
            </div>

            {isDeadline ? <SmsDisclosure /> : null}
            {isSellerOptions && <SmsConsentCheckbox
              checked={formData.smsConsent}
              onChange={(checked) => updateField('smsConsent', checked)}
            />}

            {isSellerOptions && !isDeadline ? <div>
              <p className="text-sm font-semibold text-ink-500">
                Optional: what are you mainly trying to solve?
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {primaryConstraintOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      updateField(
                        'primaryConstraint',
                        formData.primaryConstraint === option ? '' : option
                      )
                    }
                    className={`rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
                      formData.primaryConstraint === option
                        ? 'border-forest-500 bg-forest-50 text-forest-700'
                        : 'border-stone-200 bg-stone-50 text-ink-500 hover:border-stone-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div> : null}

            {!isDeadline ? <div>
              <p className="text-sm font-semibold text-ink-500">
                Optional: what condition is the property in?
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {conditionOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      updateField('condition', formData.condition === option ? '' : option)
                    }
                    className={`rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
                      formData.condition === option
                        ? 'border-forest-500 bg-forest-50 text-forest-700'
                        : 'border-stone-200 bg-stone-50 text-ink-500 hover:border-stone-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div> : null}

            {!isDeadline ? <div>
              <p className="text-sm font-semibold text-ink-500">
                Optional: when do you want to sell?
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {timelineOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      updateField('timeline', formData.timeline === option ? '' : option)
                    }
                    className={`rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
                      formData.timeline === option
                        ? 'border-forest-500 bg-forest-50 text-forest-700'
                        : 'border-stone-200 bg-stone-50 text-ink-500 hover:border-stone-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div> : null}
            </div>
          </div>
        )}

        <input
          type="text"
          name="company_website"
          value={formData.honeypot}
          onChange={(event) => updateField('honeypot', event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
        />

        <input type="hidden" name="gclid" value={formData.gclid} readOnly />
        {isSellerOptions ? <input type="hidden" name="oppref" value={formData.oppref} readOnly /> : null}
        <input type="hidden" name="utm_source" value={formData.utmSource} readOnly />
        <input type="hidden" name="utm_medium" value={formData.utmMedium} readOnly />
        <input type="hidden" name="utm_campaign" value={formData.utmCampaign} readOnly />
        <input type="hidden" name="landing_page" value={formData.landingPage} readOnly />

        {errorMessage ? (
          <div ref={alertElement} tabIndex={-1} role="alert" className="scroll-mt-24 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMessage}
            <a href={phoneLink} className="mt-3 flex min-h-[52px] items-center justify-center rounded-lg bg-[#163827] px-2 text-center text-base font-semibold text-white">Call Logan at {SITE.phone}</a>
          </div>
        ) : null}

        {!uncertain && <button
          type="submit"
          disabled={(isSellerOptions && !canContinueCurrentStage()) || isSubmitting}
          className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-[#f5ad1b] px-4 py-3 text-base font-bold text-[#163827] hover:bg-[#ffbe39] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163827] disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Sending…' : stage === 'details' ? submitLabel :
            stage === 'address' && twoSteps ? 'Continue to contact details' : 'Continue'}
        </button>}

        {!uncertain && stage !== 'address' ? (
          <button
            type="button"
            disabled={isSubmitting}
            onClick={goBack}
            className="min-h-[44px] w-full text-center text-sm text-ink-400 transition-colors hover:text-ink-600"
          >
            Back
          </button>
        ) : null}

      </form>

      {!errorMessage && <p className="mt-4 text-center text-sm text-ink-600">Have a question first?{' '}
        <a href={phoneLink} className="inline-flex min-h-[44px] items-center font-semibold underline">Call Logan at {SITE.phone}</a>
      </p>}
    </div>
  )
}
