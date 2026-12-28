// Runs actual TS modules with isolated clocks/transports. No credentials or network.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
function load(file, mocks = {}, globals = {}) {
  const exports = {};
  const source = ts.transpileModule(fs.readFileSync(path.join(root, file), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  vm.runInNewContext(source, { exports, module: { exports }, URL, URLSearchParams, Blob,
    AbortSignal, Response, Headers, crypto: require('node:crypto').webcrypto,
    console: { log() {}, error() {} }, setTimeout, clearTimeout, process: { env: {} },
    fetch: () => { throw new Error('Unexpected network'); },
    require(name) {
      if (name in mocks) return mocks[name];
      if (name === '@/lib/seller-screening-server') return require(path.join(root, 'src/lib/seller-screening-server.ts'));
      if (name === '@/lib/screening-progress') return load('src/lib/screening-progress.ts', {
        './meta-seller-funnel-events': mocks['@/lib/meta-seller-funnel-events'],
      });
      if (name.startsWith('node:')) return require(name);
      throw new Error(`Unexpected dependency: ${name}`);
    }, ...globals }, { filename: file });
  return exports;
}
const clockModule = load('src/lib/seller-visibility-clock.ts');
const policy = load('src/lib/seller-measurement-policy.ts');
const shared = load('src/lib/openai-ads-shared.ts');

function journey(initiallyVisible = true) {
  let now = 0, cleanup, observerCallback;
  const events = [], timers = new Map(), win = new Map(), doc = new Map();
  let timerId = 0;
  const address = {}, form = { querySelector: () => address };
  const document = { visibilityState: initiallyVisible ? 'visible' : 'hidden',
    documentElement: { scrollHeight: 5000 }, body: { scrollHeight: 5000 },
    getElementById: () => form, addEventListener: (k, f) => doc.set(k, f),
    removeEventListener: (k) => doc.delete(k) };
  class Observer { constructor(cb) { observerCallback = cb; } observe() {} unobserve() {} disconnect() {} }
  class Element {
    constructor(href) { this.href = href; }
    closest(selector) { return selector.startsWith('a[') ? this : null; }
    getAttribute(name) { return name === 'href' ? this.href : null; }
  }
  const window = { innerHeight: 500, scrollY: 0, IntersectionObserver: Observer,
    addEventListener: (k, f) => win.set(k, f), removeEventListener: (k) => win.delete(k),
    setTimeout: (f, ms) => { timers.set(++timerId, { f, at: now + ms }); return timerId; },
    clearTimeout: (id) => timers.delete(id) };
  const module = load('src/components/analytics/SellerOptionsJourneyTracker.tsx', {
    react: { useEffect: (f) => { cleanup = f(); } },
    '@/lib/seller-funnel-tracking': { trackSellerFunnelEvent: (type, data) => events.push({ type, ...data }) },
    '@/lib/seller-visibility-clock': clockModule,
  }, { window, document, Element, IntersectionObserver: Observer, performance: { now: () => now } });
  module.SellerOptionsJourneyTracker();
  return { events, cleanup,
    advance(ms) { now += ms; for (const [id, t] of [...timers]) if (t.at <= now) { timers.delete(id); t.f(); } },
    visibility(value) { document.visibilityState = value; doc.get('visibilitychange')(); },
    page(type, persisted) { win.get(type)({ persisted }); },
    click(href) { doc.get('click')({ target: new Element(href) }); },
    intersect(target = 'form', ratio = .5) { observerCallback([{ target: target === 'address' ? address : form, isIntersecting: ratio > 0, intersectionRatio: ratio }]); },
  };
}

test('hidden/visible are not exits and seven seconds excludes background time', () => {
  const j = journey(); j.advance(2000); j.visibility('hidden'); j.advance(30000);
  assert.equal(j.events.some(e => e.type === 'page_exited'), false);
  assert.equal(j.events.some(e => e.type === 'engaged_7s'), false);
  j.visibility('visible'); j.advance(5000);
  const event = j.events.find(e => e.type === 'engaged_7s');
  assert.equal(event.activeVisibleMs, 7000); assert.equal(event.elapsedMs, 37000);
  assert.deepEqual(j.events.filter(e => /^page_(hidden|visible)$/.test(e.type)).map(e => e.type), ['page_hidden', 'page_visible']);
  j.cleanup();
});
test('BFCache restores visible clock and resets per-hide exit deduplication', () => {
  const j = journey(); j.advance(238); j.page('pagehide', true); j.page('pagehide', true);
  j.advance(10000); j.page('pageshow', true); j.advance(1000); j.page('pagehide', false);
  const exits = j.events.filter(e => e.type === 'page_exited');
  assert.equal(exits.length, 2); assert.equal(exits[0].detail, 'pagehide_bfcache');
  assert.equal(exits[1].activeVisibleMs, 1238); assert.equal(exits[1].detail, 'pagehide');
  assert.equal(j.events.filter(e => e.type === 'page_restored').length, 1); j.cleanup();
});
test('form intersecting in a background page is not recorded as viewed', () => {
  const j = journey(false); j.intersect();
  assert.equal(j.events.some(e => e.type === 'form_viewed'), false);
  j.visibility('visible'); assert.equal(j.events.some(e => e.type === 'form_viewed'), true); j.cleanup();
});
test('container visibility does not imply the address field was visible', () => {
  const j = journey(); j.intersect(); j.intersect('address', .5);
  assert.deepEqual(j.events.filter(e => e.type === 'form_viewed').map(e => e.detail), ['form_container_visible']);
  j.intersect('address', .8); j.intersect('address', .9);
  assert.equal(j.events.filter(e => e.detail === 'address_field_visible').length, 1);
  assert.equal(j.events.find(e => e.detail === 'address_field_visible').stage, 'address'); j.cleanup();
});
test('a field hidden again before tab return is not claimed visible', () => {
  const j = journey(false); j.intersect('address', 1); j.intersect('address', 0);
  j.visibility('visible'); assert.equal(j.events.some(e => e.detail === 'address_field_visible'), false); j.cleanup();
});
test('review CTA is distinct from phone or SMS clicks', () => {
  const j = journey(); j.click('#get-options'); j.click('tel:+12025550100');
  j.click('sms:+12025550100?body=PRIVATE');
  assert.equal(j.events.filter(e => e.type === 'page_engaged' && e.detail === 'text_clicked_page').length, 1);
  assert.ok(!JSON.stringify(j.events).includes('PRIVATE'));
  assert.equal(j.events.filter(e => e.detail === 'review_cta_clicked' && e.type === 'page_engaged').length, 1);
  assert.equal(j.events.filter(e => e.type === 'call_clicked').length, 1); j.cleanup();
});

function identityHarness(blocked = false) {
  let now = 10000000;
  const storage = new Map();
  const location = { search: '?utm_source=chatgpt&utm_campaign=pilot&utm_content=compare&oppref=click-a', pathname: '/sell/options', hostname: 'example.test' };
  const document = { cookie: '', referrer: '' };
  const tracking = load('src/lib/seller-funnel-tracking.ts', {}, {
    window: { location }, document, Date: { now: () => now },
    localStorage: { getItem: () => null },
    sessionStorage: { getItem: k => { if (blocked) throw Error('blocked'); return storage.get(k); },
      setItem: (k,v) => { if (blocked) throw Error('blocked'); storage.set(k,v); } },
  });
  return { tracking, location, document, advance: ms => { now += ms; } };
}
test('URL cleanup preserves visit and attribution even when the Pixel cookie is late', () => {
  const h = identityHarness(), first = h.tracking.getSellerFunnelVisitId();
  h.location.search = ''; assert.equal(h.tracking.getSellerFunnelVisitId(), first);
  h.document.cookie = '__oppref=click-a'; assert.equal(h.tracking.getSellerFunnelVisitId(), first);
  assert.equal(h.tracking.readSellerAttribution().utm_content, 'compare');
  assert.equal(h.tracking.readSellerAttribution().oppref, 'click-a');
});
test('landing revision comes only from the fixed rendered page marker', () => {
  const h = identityHarness();
  h.location.search = '?landing_revision=options_handoff_v1';
  assert.equal(h.tracking.readSellerAttribution().landing_revision, undefined);
  h.document.getElementById = () => ({ dataset: { sellerRevision: 'original' } });
  assert.equal(h.tracking.readSellerAttribution().landing_revision, 'original');
});
test('a new explicit click rotates visit once and clears previous campaign attribution', () => {
  const h = identityHarness(), first = h.tracking.getSellerFunnelVisitId();
  h.location.search = '?oppref=click-b'; const second = h.tracking.getSellerFunnelVisitId();
  assert.notEqual(second, first); assert.equal(h.tracking.getSellerFunnelVisitId(), second);
  assert.equal(h.tracking.readSellerAttribution().utm_campaign, undefined);
  h.document.cookie = '__oppref=click-a'; h.location.search = '';
  assert.equal(h.tracking.readSellerAttribution().oppref, 'click-b');
});
test('another campaign without a click reference does not inherit the old Pixel cookie', () => {
  const h = identityHarness(); h.tracking.getSellerFunnelVisitId();
  h.document.cookie = '__oppref=click-a'; h.location.search = '?utm_campaign=different';
  assert.equal(h.tracking.readSellerAttribution().oppref, undefined);
  assert.equal(h.tracking.readSellerAttribution().oppref, undefined);
  h.advance(30 * 60 * 1000); assert.equal(h.tracking.readSellerAttribution().oppref, undefined);
  h.location.search = ''; assert.equal(h.tracking.readSellerAttribution().oppref, undefined);
});
test('explicit source changes and an initial non-OpenAI arrival never inherit an OpenAI cookie', () => {
  for (const existing of [true, false]) {
    const h = identityHarness(); const old = existing ? h.tracking.getSellerFunnelVisitId() : null;
    h.document.cookie = '__oppref=click-a'; h.location.search = '?utm_source=google&utm_medium=cpc';
    if (existing) assert.notEqual(h.tracking.getSellerFunnelVisitId(), old);
    assert.equal(h.tracking.readSellerAttribution().oppref, undefined);
    assert.equal(h.tracking.readSellerAttribution().utm_campaign, undefined);
    h.location.search = ''; h.advance(30 * 60 * 1000);
    assert.equal(h.tracking.readSellerAttribution().oppref, undefined);
  }
});
test('idle expiry rotates a visit and denied storage remains stable in memory', () => {
  for (const blocked of [false, true]) {
    const h = identityHarness(blocked), first = h.tracking.getSellerFunnelVisitId();
    h.location.search = ''; assert.equal(h.tracking.getSellerFunnelVisitId(), first);
    h.advance(30 * 60 * 1000); assert.notEqual(h.tracking.getSellerFunnelVisitId(), first);
  }
});
test('failed beacon falls back to keepalive fetch with the identical event', () => {
  const store = new Map(), requests = [], beacons = [];
  const tracking = load('src/lib/seller-funnel-tracking.ts', {}, {
    window: { location: { search: '', pathname: '/sell/options', hostname: 'example.test' }, innerWidth: 400 },
    document: { cookie: '', referrer: '' },
    sessionStorage: { getItem: k => store.get(k), setItem: (k, v) => store.set(k, v) },
    localStorage: { getItem: () => null },
    navigator: { userAgent: 'Android', sendBeacon: (url, body) => { beacons.push(body); return false; } },
    fetch: (url, opts) => { requests.push(opts); return Promise.resolve({ ok: true }); },
  });
  tracking.trackSellerFunnelEvent('page_exited', { beacon: true, detail: 'pagehide' });
  assert.equal(beacons.length, 1); assert.equal(requests.length, 1); assert.equal(requests[0].keepalive, true);
  assert.equal(JSON.parse(requests[0].body).detail, 'pagehide');
});
test('only explicit QA markers suppress measurement', () => {
  for (const input of [{ internalQa: true }, { utmSource: 'codex' },
    { adAttribution: { utm_source: 'codex_internal_qa' } }, { landingPage: '/sell/options?internal_qa=1' }])
    assert.equal(policy.isSellerMeasurementQa(input), true);
  assert.equal(policy.isSellerMeasurementQa({ utmSource: 'chatgpt', landingPage: '/sell/options' }), false);
});

function conversion(env = {}, transport = async () => new Response('{}')) {
  return load('src/server/openai-ads-conversions.ts', {
    'server-only': {}, '@/lib/constants': { SITE: { url: 'https://example.test' } },
    '@/lib/openai-ads-shared': shared,
  }, { process: { env: { OPENAI_ADS_PIXEL_ID: 'test', OPENAI_ADS_CONVERSIONS_API_KEY: 'fake', ...env } }, fetch: transport });
}
const lead = { submissionId: '00000000-0000-4000-8000-000000000001', occurredAt: '2026-09-03T12:00:00Z' };
test('QA never calls provider even if a real-looking referral is present', async () => {
  const result = await conversion({}, () => { throw new Error('Must not call'); })
    .reportOpenAILeadCreated({ ...lead, internalQa: true, oppref: 'opaque' });
  assert.equal(result.status, 'skipped'); assert.equal(result.measurementMode, 'qa');
});
test('validation and production transport outcomes are distinct and IDs stable', async () => {
  const bodies = [];
  const send = async (_, opts) => { bodies.push(JSON.parse(opts.body)); return new Response('{}'); };
  const prod = await conversion({}, send).reportOpenAILeadCreated(lead);
  const valid = await conversion({ OPENAI_ADS_CONVERSIONS_VALIDATE_ONLY: 'true' }, send).reportOpenAILeadCreated(lead);
  assert.equal(prod.referenceId, 'production_http_accepted'); assert.equal(valid.referenceId, 'validation_http_accepted');
  assert.equal(bodies[0].validate_only, false); assert.equal(bodies[1].validate_only, true);
  assert.equal(bodies[0].events[0].id, bodies[1].events[0].id);
});
test('provider errors and ambiguous network failures retain mode without raw error contents', async () => {
  const rejected = await conversion({}, async () => new Response('{}', { status: 400 })).reportOpenAILeadCreated(lead);
  assert.equal(rejected.referenceId, 'production_http_400');
  const unknown = await conversion({}, async () => { throw new Error('private transport text'); }).reportOpenAILeadCreated(lead);
  assert.equal(unknown.status, 'outcome_unknown'); assert.equal(unknown.referenceId, 'production_transport_unknown');
});

const metaPolicy = load('src/lib/meta-measurement-policy.ts');
function routeHarness({ duplicate = false, savedQa = false, validateOnly = false, transportUnknown = false,
  metaEnabled = false, metaUnknown = false,
  lazarusConfigured = false } = {}) {
  const events = [], submissions = [], conversions = [], savedOutcomes = [], forwardedLeads = [], requests = [], metaCalls = [], metaSaved = [];
  const api = load('src/app/api/leads/route.ts', {
    'next/server': { NextResponse: { json: (data, init) => Response.json(data, init) } },
    '@/lib/constants': { SITE: { url: 'https://example.test', phone: '555-0100' } },
    '@/lib/mailchimp': { syncSellerLeadToMailchimp: () => { throw new Error('Not permitted'); } },
    '@/lib/seller-measurement-policy': policy,
    '@/lib/meta-measurement-policy': metaPolicy,
    '@/server/meta-seller-feedback-context': { buildMetaFeedbackContext: () => undefined, withdrawMetaFeedbackPermission: async () => true },
    '@/server/meta-ads-conversions': {
      metaMeasurementConfig: input => {
        const eventId = metaPolicy.metaLeadEventId(input.submissionId);
        return metaEnabled && !input.internalQa && metaPolicy.hasMetaMeasurementPermission(input.choice)
          ? { mode: 'production', eventId }
          : { skipped: { status: 'skipped', measurementMode: 'disabled', eventId } };
      },
      reportMetaLead: async input => { metaCalls.push(input); return {
        status: metaUnknown ? 'outcome_unknown' : 'provider_accepted', measurementMode: 'production',
        eventId: metaPolicy.metaLeadEventId(input.submissionId),
      }; },
    },
    '@/server/team-lead-alerts':{queueTeamLeadAlerts:async()=>false,dispatchTeamLeadAlerts:async()=>{}},'@/lib/dominion-leads': {
      DOMINION_OPTIONS_FLOW: 'seller_options_v1', DominionOptionsSubmissionConflictError: class extends Error {},
      isDominionOptionsSubmissionId: value => typeof value === 'string' && value.length === 36,
      dominionOptionsDeliveryStatus: () => 'needs_review',
      recordDominionOptionsDelivery: async (_, __, outcome, meta) => { savedOutcomes.push(outcome); metaSaved.push(meta); },
      recordDominionOptionsLeadSubmission: async (input, id, measurement) => {
        submissions.push({ input, measurement });
        return { duplicate, record: { id: 1, optionsReceipt: {
          measurementClass: savedQa || measurement.internalQa ? 'internal_qa' : 'unmarked',
        } } };
      },
    },
    '@/lib/seller-funnel-events': {
      normalizeSellerFunnelEvent: event => event,
      recordSellerFunnelEvent: async event => { events.push(event); return { duplicate: false }; },
    },
    '@/lib/meta-seller-qualifier': load('src/lib/meta-seller-qualifier.ts'),
    '@/lib/meta-seller-funnel-events': {
      normalizeMetaSellerFunnelEvent: event => event,
      recordMetaSellerFunnelEvent: async event => { events.push(event); return { duplicate: false }; },
    },
    '@/server/openai-ads-conversions': {
      reportOpenAILeadCreated: async input => {
        conversions.push(input);
        if (transportUnknown) return { status: 'outcome_unknown', referenceId: 'production_transport_unknown', measurementMode: 'production' };
        if (input.internalQa) return { status: 'skipped', referenceId: 'internal_qa', measurementMode: 'qa' };
        return { status: 'provider_accepted', referenceId: validateOnly ? 'validation_http_accepted' : 'production_http_accepted',
          measurementMode: validateOnly ? 'validation' : 'production' };
      },
    },
  }, {
    process: { env: {
      OPENAI_ADS_CONVERSIONS_VALIDATE_ONLY: String(validateOnly),
      ...(lazarusConfigured ? {
        LAZARUS_OPTIONS_INTAKE_URL: 'https://lazarus.example.test/api/intake/leads',
        LAZARUS_OPTIONS_INTAKE_CREATE_LEAD_KEY: 'test-only',
      } : {}),
    } },
    fetch: async (url, options) => {
      requests.push(url);
      forwardedLeads.push(JSON.parse(options.body));
      return Response.json({ ppcLeadId: 'test-ppc-1', lead: { id: 'test-ppc-1' } });
    },
  });
  const body = { address: '123 Example Street', state: 'WA', firstName: 'QA', phone: '2025550100',
    sellerAuthority: 'owner', submissionFlow: 'seller_options_v1', submissionId: lead.submissionId,
    funnelVisitId: '00000000-0000-4000-8000-000000000002', utmSource: 'chatgpt' };
  return { events, submissions, conversions, savedOutcomes, forwardedLeads, metaCalls, metaSaved, async post(changes = {}) {
    const response = await api.POST({ headers: new Headers(), json: async () => ({ ...body, ...changes }) });
    // Check outside the route so its best-effort delivery catch cannot swallow a failed assertion.
    for (const url of requests) {
      assert.equal(lazarusConfigured, true);
      assert.equal(url, 'https://lazarus.example.test/api/intake/leads');
    }
    return { status: response.status, data: await response.json(), headers: response.headers };
  } };
}
test('server QA accepts valid intake but marks receipt and excludes both OpenAI transports', async () => {
  const h = routeHarness(); const r = await h.post({ internalQa: true });
  assert.equal(r.data.accepted, true); assert.equal(r.data.openaiBrowserEligible, false);
  assert.equal(h.submissions[0].measurement.internalQa, true);
  assert.equal(h.conversions[0].internalQa, true);
  assert.equal(h.events.some(e => e.eventType === 'conversion_skipped' && e.detail === 'internal_qa'), true);
  assert.equal(h.events.some(e => e.eventType === 'conversion_reported'), false);
});
test('QA does not bypass required seller validation', async () => {
  const h = routeHarness(); const r = await h.post({ internalQa: true, phone: 'bad' });
  assert.equal(r.status, 400); assert.equal(h.submissions.length, 0); assert.equal(h.conversions.length, 0);
});
test('unmarked duplicate of saved QA receipt cannot enable browser reporting or repeat server delivery', async () => {
  const h = routeHarness({ duplicate: true, savedQa: true }); const r = await h.post();
  assert.equal(r.data.accepted, true); assert.equal(r.data.duplicate, true);
  assert.equal(r.data.openaiBrowserEligible, false); assert.equal(h.conversions.length, 0);
});
test('a duplicate never becomes browser eligible after validation mode turns off', async () => {
  const h = routeHarness({ duplicate: true, validateOnly: false }); const r = await h.post();
  assert.equal(r.data.openaiBrowserEligible, false); assert.equal(h.conversions.length, 0);
});
test('validation-only acceptance is not conversion_reported and blocks production browser event', async () => {
  const h = routeHarness({ validateOnly: true }); const r = await h.post();
  assert.equal(r.data.openaiBrowserEligible, false);
  assert.equal(h.events.some(e => e.eventType === 'conversion_validated'), true);
  assert.equal(h.events.some(e => e.eventType === 'conversion_reported'), false);
  assert.equal(h.savedOutcomes[0].measurementMode, 'validation');
});
test('transport ambiguity is not called a known conversion failure and receipt records it', async () => {
  const h = routeHarness({ transportUnknown: true }); const r = await h.post();
  assert.equal(r.data.accepted, true);
  assert.equal(h.events.some(e => e.eventType === 'conversion_unknown'), true);
  assert.equal(h.events.some(e => e.eventType === 'conversion_failed'), false);
  assert.equal(h.savedOutcomes[0].status, 'outcome_unknown');
});
test('conversion outcome persists even without an anonymous visit', async () => {
  const h = routeHarness({ validateOnly: true }); await h.post({ funnelVisitId: '' });
  assert.equal(h.events.length, 0); assert.equal(h.savedOutcomes[0].measurementMode, 'validation');
});
test('normalizer accepts explicit new lifecycle events and rejects invalid visible duration', () => {
  const normalize = load('src/lib/seller-funnel-events.ts', {
    'server-only': {}, '@/lib/dominion-supabase': { getDominionServiceClient: () => null },
  }).normalizeSellerFunnelEvent;
  const base = { eventId: lead.submissionId, visitId: lead.submissionId, eventType: 'page_hidden',
    pagePath: '/sell/options', occurredAt: new Date().toISOString(), activeVisibleMs: 238 };
  assert.equal(normalize(base).activeVisibleMs, 238);
  assert.equal(normalize({ ...base, activeVisibleMs: -1 }).activeVisibleMs, null);
  assert.equal(normalize({ ...base, eventType: 'conversion_unknown' }).eventType, 'conversion_unknown');
});

test('Microsoft click and campaign identifiers survive intake normalization without replacing Google fields', async () => {
  const h=routeHarness();
  const r=await h.post({internalQa:true,source:'microsoft_ads_ppc',utmSource:'bing',adAttribution:{msclkid:'0123456789abcdef0123456789abcdef',ms_campaign_id:'489403359',ms_adgroup_id:'123',ms_network:'o',ms_device:'c',ms_matchtype:'e',utm_id:'489403359',gclid:'preserved-existing-value',untrusted_secret:'must-not-survive'}});
  assert.equal(r.data.accepted,true);
  const a=h.submissions[0].input.adAttribution;
  assert.equal(a.msclkid,'0123456789abcdef0123456789abcdef');
  assert.equal(a.ms_campaign_id,'489403359');assert.equal(a.ms_adgroup_id,'123');
  assert.equal(a.ms_network,'o');assert.equal(a.ms_device,'c');assert.equal(a.ms_matchtype,'e');
  assert.equal(a.utm_id,'489403359');assert.equal(a.gclid,'preserved-existing-value');
  assert.equal(a.untrusted_secret,undefined);
});

// Exercise the actual general intake with transport doubles. No real recipients are contacted.
function callbackHarness(saved, delivered, paid = false) {
  const mail=[], cards=[], unexpected=[], records=[]
  const db=load('src/lib/dominion-leads.ts',{
    '@/lib/dominion-supabase':{getDominionServiceClient:()=>saved===null?null:({
      from(name){
        assert.equal(name,'dominion_website_lead_receipts')
        let op,change,where={}
        return {
          insert(row){op='insert';change=row;return this},
          update(row){op='update';change=row;return this},
          eq(k,v){where[k]=v;return this},select(){return this},
          async single(){
            if(op==='insert'){
              if(!saved)return {data:null,error:{code:'down'}}
              if(records.find(x=>x.submission_id===change.submission_id))return {error:{code:'23505'}}
              records.push({id:12,...change});return {data:records[0]}
            }
            const {data}=await this.maybeSingle()
            return {data:data?Object.assign(data,change):null}
          },
          async maybeSingle(){return {data:records.find(r=>Object.entries(where).every(([k,v])=>r[k]===v))}}
        }
      }
    })}
  })
  const api=load('src/app/api/leads/route.ts',{
   'next/server':{NextResponse:{json:(v,o)=>Response.json(v,o)}},
   '@/server/team-lead-alerts':{},'@/lib/constants':{SITE:{url:'https://example.test',phone:'555-0100'}},
   '@/lib/dominion-leads':db,
   '@/lib/mailchimp':{syncSellerLeadToMailchimp:async()=>({status:'skipped'})},
   '@/server/openai-ads-conversions':{},'@/lib/seller-measurement-policy':policy,
   '@/server/meta-ads-conversions':{},'@/server/meta-seller-feedback-context':{},
   '@/lib/meta-measurement-policy':metaPolicy,'@/lib/seller-funnel-events':{},
   '@/lib/meta-seller-qualifier':load('src/lib/meta-seller-qualifier.ts'),
   '@/lib/meta-seller-funnel-events':{normalizeMetaSellerFunnelEvent:e=>e}
  },{
    process:{env:{RESEND_API_KEY:'mock',LAZARUS_INTAKE_URL:'https://crm.example.test/',LAZARUS_INTAKE_CREATE_LEAD_KEY:'mock'}},
    fetch:async(url,opts)=>{
      const payload=JSON.parse(opts.body)
      if(url==='https://api.resend.com/emails')mail.push(payload)
      else if(url==='https://crm.example.test/')cards.push(payload)
      else unexpected.push(url)
      if(typeof delivered==='function')return delivered(url,payload)
      return Response.json(delivered?{id:'mock',leadId:'mock'}:{},{status:delivered?200:503})
    }
  })
  const post=(change={})=>api.POST({headers:new Headers(),json:async()=>({
   address:'123 Sample Street, Post Falls ID',city:'Post Falls',state:'ID',firstName:'Sample',phone:'2085550100',
   submissionId:'00000000-0000-4000-8000-000000000451',homeCallback:true,source:'website',
   landingPage:paid?'/offer?gclid=test-paid&utm_source=test':'/neighborhoods/post-falls?utm_source=test',message:'Best time to call: after 4',sms_consent:false,utmSource:'test',...change
  })})
  return {post,records,mail,cards,unexpected}
}

for (const paid of [false,true]) for (const [saved, delivered, expected] of [[true,true,true],[false,true,false],[true,false,false],[false,false,false]]) {
 test((paid?'Paid':'Homepage')+' callback receipt saved=' + saved + ' team accepted=' + delivered, async () => {
  const {post,records,mail,cards,unexpected}=callbackHarness(saved,delivered,paid)
  assert.equal((await post({city:''})).status,400)
  assert.equal((await post({submissionId:'bad'})).status,400)
  const response=await post()
  const data=await response.json()
  assert.equal(data.success,expected)
  assert.equal(data.teamAccepted,saved && delivered)
  assert.equal(data.controlRecorded,saved)
  if(!saved){
   assert.equal(response.status,503)
   assert.equal(mail.length+cards.length+records.length+unexpected.length,0)
   return
  }
  const retry=await (await post()).json()
  assert.equal(retry.duplicate,true)
  assert.equal(retry.success,expected)
  assert.equal((await post({phone:'5095550105'})).status,409)
  assert.equal(records.length,1)
  const content=JSON.parse(records[0].content)
  assert.equal(content.state,'ID')
  assert.equal(content.city,'Post Falls')
  assert.equal(content.utmSource,'test')
  assert.match(content.landingPage,paid?/^\/offer\?gclid=test-paid/:/post-falls/)
  assert.equal(content.teamAccepted,delivered)
  for(const channel of ['email','lazarus']) {
   assert.equal(content.callbackDelivery[channel].status,delivered?'provider_accepted':'failed')
   assert.equal(content.callbackDelivery[channel].referenceId,delivered?'mock':undefined)
  }
  assert.match(content.notes,/Best time to call: after 4/)
  assert.equal(cards.length,1)
  assert.match(cards[0].notes,/Best time to call: after 4/)
  const notifications=mail.filter(m=>m.to.includes('leads@dominionhomedeals.com'))
  assert.equal(notifications.length,1)
  assert.deepEqual(notifications[0].to.sort(),['adam','leads','logan'].map(x=>x+'@dominionhomedeals.com'))
  assert.match(notifications[0].html,/Best time to call: after 4/)
  assert.equal(unexpected.length,0)
 })
}

test('A callback requires a provider reference and preserves partial or uncertain outcomes without replay',async()=>{
 for(const [email,crm,accepted] of [
   [{},{},false],
   [{id:' '},{leadId:'A',lead:{id:'B'}},false],
   [{id:'mail',error:true},{leadId:'lead',success:false},false],
   [{id:'mail'},{},true],
   [{},{lead:{id:'lead'}},true],
 ]){
   const h=callbackHarness(true,url=>Response.json(url.includes('crm.example.test')?crm:email))
   const result=await (await h.post()).json()
   assert.equal(result.controlRecorded,true)
   assert.equal(result.teamAccepted,accepted)
   assert.equal(result.success,accepted)
   const saved=JSON.parse(h.records[0].content)
   assert.equal(saved.callbackDelivery.email.status,accepted && email.id?'provider_accepted':'outcome_unknown')
   assert.equal(saved.callbackDelivery.lazarus.status,accepted && crm.lead?'provider_accepted':'outcome_unknown')
   const retry=await (await h.post()).json()
   assert.equal(retry.duplicate,true)
   assert.equal(retry.success,accepted)
   assert.equal(h.records.length,1)
   assert.equal(h.cards.length,1)
   assert.equal(h.mail.filter(m=>m.html).length,1)
 }
})

test('An in-flight callback duplicate cannot trigger a second handoff or claim acceptance early',async()=>{
 let release, started
 const waiting=new Promise(resolve=>{release=resolve})
 const sending=new Promise(resolve=>{started=resolve})
 const h=callbackHarness(true,async()=>{
   started()
   await waiting
   return Response.json({id:'message',leadId:'record'})
 })
 const first=h.post()
 await sending
 const during=await (await h.post()).json()
 release()
 assert.equal(during.duplicate,true)
 assert.equal(during.success,false)
 assert.equal((await (await first).json()).success,true)
 assert.equal((await (await h.post()).json()).success,true)
 assert.equal((await h.post({state:'WA'})).status,409)
 assert.equal((await h.post({sms_consent:true})).status,409)
 assert.equal(h.cards.length,1)
 assert.equal(h.mail.filter(m=>m.html).length,1)
})

test('Microsoft campaign details survive a clean offer link and callback without extra URL data or double escaping',async()=>{
 const location={pathname:'/neighborhoods/post-falls',search:'?utm_source=bing&utm_campaign=Fix%20%26%20sell&msclkid=click&ms_campaign_id=123&ms_adgroup_id=456&utm_id=789&phone=private'}
 const saved=new Map()
 const sessionStorage={getItem:key=>saved.get(key),setItem:(key,value)=>saved.set(key,value)}
 const {sellerEntry}=load('src/components/seller-home/entry.ts',{},{location,sessionStorage})
 const entry=sellerEntry()
 assert.doesNotMatch(entry,/private|phone/)
 Object.assign(location,{pathname:'/offer',search:''})
 assert.equal(sellerEntry(),entry)
 const h=callbackHarness(true,true)
 const note="Can't leave before 4 & prefer <evenings>"
 const click='G'.repeat(220)
 const response=await h.post({
   lastName:"O'Brien",city:"Coeur d'Alene",phone:'+1 (208) 555-0100',message:note,
   landingPage:entry+'&gclid='+click+'&notes=private',utmSource:'',utmCampaign:'Fix & sell',
 })
 assert.equal((await response.json()).success,true)
 const content=JSON.parse(h.records[0].content)
 assert.equal(content.city,"Coeur d'Alene")
 assert.equal(content.fullName,"Sample O'Brien")
 assert.equal(content.phone,'2085550100')
 assert.equal(content.notes,note)
 assert.equal(content.utmSource,'bing')
 assert.equal(content.utmCampaign,'Fix & sell')
 assert.equal(content.gclid,click)
 assert.equal(content.landingPage,entry+'&gclid='+click)
 assert.equal(content.adAttribution.msclkid,'click')
 assert.equal(content.adAttribution.ms_campaign_id,'123')
 assert.equal(content.adAttribution.ms_adgroup_id,'456')
 assert.equal(content.adAttribution.utm_id,'789')
 assert.equal(content.adAttribution.notes,undefined)
 assert.equal(h.cards[0].sourceDetails.landingPage,content.landingPage)
 assert.ok(h.cards[0].notes.includes(note))
 const html=h.mail.find(m=>m.html).html
 assert.ok(html.includes('Can&#39;t leave before 4 &amp; prefer &lt;evenings&gt;'))
 assert.doesNotMatch(html,/&amp;amp;|&amp;#39;|private|<evenings>/)
 location.search='?gclid=new'
 assert.equal(sellerEntry(),'/offer?gclid=new')
})

test('Google ad template keeps the ad group and placement through callback and respects explicit source and medium',async()=>{
 const campaign={utm_term:'sell a house',utm_campaign:'123',utm_adgroup:'456',gclid:'synthetic',cq_src:'google_ads',cq_med:'search',cq_plac:'fixture',cq_net:'g',cq_plt:'gp'}
 for(const [explicit,source,medium] of [
   [{},'google','cpc'],
   [{utm_source:'partner',utm_medium:'referral'},'partner','referral'],
   [{utm_medium:'paid-search'},'google','paid-search'],
   [{cq_src:'other'},'',''],
 ]){
   const fields={...campaign,...explicit}
   const location={pathname:'/offer',search:'?'+new URLSearchParams({...fields,cq_unknown:'discard'})}
   const {sellerEntry}=load('src/components/seller-home/entry.ts',{},{location})
   const landingPage=sellerEntry()
   const h=callbackHarness(true,true,true)
   const response=await h.post({landingPage,utmSource:'',utmMedium:''})
   assert.equal((await response.json()).success,true)
   const saved=JSON.parse(h.records[0].content)
   const crm=h.cards[0].sourceDetails
   assert.equal(saved.landingPage,landingPage)
   assert.equal(crm.landingPage,landingPage)
   assert.doesNotMatch(landingPage,/cq_unknown|discard/)
   assert.equal(saved.utmSource,source)
   assert.equal(saved.utmMedium,medium)
   assert.equal(crm.utmSource||'',source)
   assert.equal(crm.utmMedium||'',medium)
   for(const [key,value] of Object.entries(fields)){
     assert.equal(new URL(landingPage,'https://example.test').searchParams.get(key),value)
     assert.equal(saved.adAttribution[key],value)
     assert.ok(h.cards[0].notes.includes(key+': '+value))
     assert.ok(h.mail.find(m=>m.html).html.includes(key+': '+value))
   }
 }
})

test('Callback retry IDs survive denied tab storage and expire without storing contact details',async()=>{
 let now=1000
 const saved=new Map()
 const storage={getItem:key=>saved.get(key),setItem:(key,value)=>saved.set(key,value)}
 const fields=['2085550100','Example Owner','Private address','Private details']
 for(const sessionStorage of [storage,{}]){
   const {requestId}=load('src/components/seller-home/entry.ts',{},{sessionStorage,TextEncoder,Date:{now:()=>now}})
   const original=await requestId(fields)
   assert.equal(await requestId(fields),original)
   assert.notEqual(await requestId([...fields,'changed']),original)
   now+=30*60*1000
   assert.notEqual(await requestId(fields),original)
 }
 for(const field of fields)assert.ok(!JSON.stringify([...saved]).includes(field))
})

test('Seller addresses preserve street, city, postal code and state with and without punctuation',()=>{
 const {propertyAddress}=load('src/components/seller-home/location.ts')
 for(const address of ['123 Example Street, Post Falls ID','123 Example Street Post Falls ID','123 Example Street Post Falls, Idaho 83854']){
  const location=propertyAddress(address)
  assert.equal(location.address,address)
  assert.equal(location.city,'Post Falls')
  assert.equal(location.state,'ID')
 }
 assert.equal(propertyAddress('123 Main St, Coeur d’Alene ID 83814').city,"Coeur d'Alene")
 assert.equal(propertyAddress('123 Sample St Spokane Valley Washington 99216').zip,'99216')
 assert.equal(propertyAddress('123 Main St WA'),null)
 assert.equal(propertyAddress('123 Main St, Anytown WA').city,'Anytown')
})

test('A missing receipt service preserves general delivery and requires provider acknowledgement', async()=>{
  for(const delivered of [true,false]){
    const h=callbackHarness(null,delivered)
    const res=await (await h.post({email:'test@example.test',timeline:'ASAP',condition:'Needs work'})).json()
    assert.equal(res.success,delivered)
    assert.equal(res.teamAccepted,delivered)
    assert.equal(res.deliveryConfirmed,delivered)
    assert.equal(res.controlRecorded,false)
    assert.equal(h.records.length,0)
    assert.equal(h.cards.length,1)
    const notices=h.mail.filter(m=>m.to.includes('leads@dominionhomedeals.com'))
    assert.equal(notices.length,1)
    assert.match(notices[0].subject,/URGENT/)
    assert.match(notices[0].html,/test@example.test/)
  }
})
test('An internal intent selection preserves the Google click and original campaign',()=>{
  const location={pathname:'/',search:'?gclid=test123&utm_source=google'}
  const {sellerEntry}=load('src/components/seller-home/entry.ts',{},{location})
  const initial=sellerEntry()
  Object.assign(location,{pathname:'/sell/as-is',search:'?reason=repairs'})
  assert.equal(sellerEntry(),initial)
})
