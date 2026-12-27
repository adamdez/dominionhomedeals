"use client";
import { HomeCore, type Inquiry } from "./HomeCore";
import { GOOGLE_ADS_CONVERSION_ID, GOOGLE_ADS_LEAD_FORM_LABEL, trackFormStep, trackLeadFormSubmission } from "@/lib/tracking";

import { propertyAddress } from "./location";
import { sellerEntry, requestId } from "./entry";
const confirmed = new Set<string>();
async function submit(form: Inquiry) {
  const landingPage = sellerEntry();
  const params = new URL(landingPage, location.origin).searchParams;
  const value = (key: string) => params.get(key) || "";
  const [firstName, ...last] = form.name.trim().split(/\s+/);
  const parsed = propertyAddress(form.addr);
  if (!parsed) return false;
  const { address, city, state, zip } = parsed;
  const phone = form.tel.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  const submissionId = await requestId([
    phone,
    address.toLowerCase().replace(/[,\s]+/g, " "),
    form.name.trim().toLowerCase(),
    form.need.trim(),
    form.when.trim(),
    String(form.sms),
    form.email.trim().toLowerCase(), form.timeline, form.condition, "site",
  ]);
  if (confirmed.has(submissionId)) return true;
  // Preserve the existing ad click across internal links and return visits.
  let gclid = value("gclid");
  if (!gclid && !value("msclkid") && !value("gbraid") && !value("wbraid") &&
      (!value("utm_source") || value("utm_source").toLowerCase() === "google")) {
    try { gclid = localStorage.getItem("gclid")?.slice(0, 240) || ""; } catch {}
  }
  const googleAds = value("cq_src") === "google_ads";

  const timestamp = form.sms ? new Date().toISOString() : null;
  const contactNote = [
    form.need.trim(),
    form.when.trim() ? "Best time to call: " + form.when.trim() : "",
  ]
    .filter(Boolean)
    .join(" | ");
  const body = {
    address,
    city,
    state,
    zip,
    submissionId,
    firstName,
    lastName: last.join(" "),
    phone,
    email: form.email.trim(),
    condition: form.condition,
    timeline: form.timeline,
    message: contactNote,
    homeCallback: true,
    source: "website",
    landingPage,
    tcpaConsent: false,
    tcpaTimestamp: null,
    sms_consent: form.sms,
    sms_consent_timestamp: timestamp,
    smsOptIn: form.sms,
    smsOptInTimestamp: timestamp,
    honeypot: form.trap,
    utmSource: value("utm_source") || (googleAds ? "google" : ""),
    utmMedium: value("utm_medium") || (googleAds ? "cpc" : ""),
    utmTerm: value("utm_term"),
    utmCampaign: value("utm_campaign"),
    utmContent: value("utm_content"),
    gclid,
    gbraid: value("gbraid"),
    wbraid: value("wbraid"),
  };
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 18000);
  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const result = await response.json();
    if (
      !response.ok ||
      result.success !== true ||
      (result.controlRecorded !== true && result.deliveryConfirmed !== true) ||
      result.teamAccepted !== true
    )
      return false;
    confirmed.add(submissionId);
    if (result.duplicate === true) return true;
  } finally {
    clearTimeout(timer);
  }
  // Keep seller notes and the requested callback time out of conversion events.
  try {
    trackLeadFormSubmission({
      landingPage: body.landingPage,
      utmSource: body.utmSource,
      utmMedium: body.utmMedium,
      utmCampaign: body.utmCampaign,
      propertyCity: city,
      propertyState: state,
      propertyCondition: form.condition || "Not provided",
      sellerTimeline: form.timeline || "Not provided",
    });
    // This flow confirms inline. The existing thank-you route is never loaded.
    if (!window.__dominionAnalyticsBlocked?.() && !window.__dominionAdsTrackingBlocked?.()) {
      window.gtag?.("event", "conversion", {
        send_to: GOOGLE_ADS_CONVERSION_ID + "/" + GOOGLE_ADS_LEAD_FORM_LABEL,
        transaction_id: submissionId,
        value: 1.0,
        currency: "USD",
      });
    }
  } catch {
    /* Recording a conversion is separate from accepting an inquiry. */
  }
  return true;
}
export function SellerHome() {
  return (
    <HomeCore
      submit={submit}
      step={() => {
        try {
          trackFormStep(2, "details");
        } catch {}
      }}
    />
  );
}
