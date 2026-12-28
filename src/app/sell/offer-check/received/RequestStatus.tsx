'use client'

import { useEffect, useState } from 'react'

export function RequestStatus() {
  const [confirmed, setConfirmed] = useState(false)
  useEffect(() => {
    // A bookmark, stale tab, or refresh cannot establish a new submission.
    try {
      const time = Number(sessionStorage.getItem('dh-offer-confirmed-at'))
      sessionStorage.removeItem('dh-offer-confirmed-at')
      const age = Date.now() - time
      if (age >= 0 && age < 120000) setConfirmed(true)
    } catch { /* Storage unavailable. Keep the neutral message. */ }
  }, [])

  return (
    <div aria-live="polite">
      <h1 className="font-display text-4xl text-ink-600">
        {confirmed ? 'We received your request.' : 'Questions about your request?'}
      </h1>
      <p className="mt-5 leading-relaxed text-ink-600">
        {confirmed
          ? 'Logan usually calls back Monday through Saturday, 7 am to 8 pm Pacific. This is a call request, not an offer to buy.'
          : 'If you’re unsure whether your request went through, call Logan to check before sending it again.'}
      </p>
    </div>
  )
}
