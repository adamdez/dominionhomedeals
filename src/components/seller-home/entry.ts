const allowed = [
  "utm_source",
  "utm_campaign",
  "utm_medium",
  "utm_content",
  "utm_term",
  "utm_adgroup",
  "reason",
  "cq_src",
  "cq_med",
  "cq_plac",
  "cq_net",
  "cq_plt",
  "gclid",
  "msclkid",
  "utm_id",
  "ms_campaign_id",
  "ms_adgroup_id",
  "ms_matchtype",
  "ms_network",
  "ms_device",
  "gbraid",
  "wbraid",
];
const key = "dh.seller.entry.v1";
const lifetime = 30 * 60 * 1000;
type Entry = { url: string; time: number };
let recent: Entry | undefined;
function entryUrl(url: string) {
  const [pathname, search] = url.split("?");
  const incoming = new URLSearchParams(search);
  const parameters = new URLSearchParams();
  for (const field of allowed) {
    const value = incoming.get(field)?.trim();
    if (
      field === "reason" &&
      (!value ||
        !/^(general|cash|buyer|timing|repairs|inherited|rental|notice)$/.test(
          value,
        ) ||
        incoming.getAll(field).length !== 1)
    )
      continue;
    if (value) parameters.set(field, value.slice(0, 240));
  }
  const path = /^\/(?:[a-z0-9-]+\/?)*$/i.test(pathname) ? pathname : "/";
  return path + (parameters.size ? "?" + parameters : "");
}
export function sellerEntry() {
  const now = Date.now(),
    url = entryUrl(location.pathname + location.search);
  let stored = recent;
  try {
    stored = JSON.parse(sessionStorage.getItem(key) || "null") || recent;
  } catch {}
  if (
    !stored ||
    !Number.isFinite(stored.time) ||
    stored.time > now ||
    now - stored.time >= lifetime ||
    typeof stored.url !== "string" ||
    stored.url !== entryUrl(stored.url) ||
    /[?&](?!reason=)[^&=]+=/.test(url) ||
    // A clean internal link to the offer must not discard the original click.
    (url === "/offer" && !stored.url.includes("?") && stored.url !== "/offer")
  ) {
    stored = { url, time: now };
  }
  recent = stored;
  try {
    sessionStorage.setItem(key, JSON.stringify(stored));
  } catch {}
  return stored.url;
}
// An unchanged retry within the tab reuses its original random ID.
// Do not store the address, seller’s notes or phone in session storage.
const ids = new Map<string, Entry>();
export async function requestId(fields: string[]) {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(JSON.stringify(fields)),
  );
  const idKey =
    "dh.callback." +
    Array.from(new Uint8Array(bytes))
      .map((x) => x.toString(16).padStart(2, "0"))
      .join("");
  const now = Date.now();
  let old = ids.get(idKey);
  try {
    old = JSON.parse(sessionStorage.getItem(idKey) || "null") || old;
  } catch {}
  if (
    old &&
    Number.isFinite(old.time) &&
    old.time <= now &&
    now - old.time < lifetime &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      old.url,
    )
  )
    return old.url;
  const value = { url: crypto.randomUUID(), time: now };
  ids.set(idKey, value);
  try {
    sessionStorage.setItem(idKey, JSON.stringify(value));
  } catch {}
  return value.url;
}
