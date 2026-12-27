import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isPublicCrawler } from "@/lib/crawler-access";

const ALLOWED_COUNTRIES = new Set(["US"]);

const LEGACY_AL_PATHS = [
  /^\/al(?:\/|$)/i,
  /^\/boardroom(?:\/|$)/i,
  /^\/planner(?:\/|$)/i,
  /^\/reviews(?:\/|$)/i,
  /^\/borelandops-root(?:\/|$)/i,
  /^\/app(?:\/|$)/i,
];

function trimOrigin(value: string): string {
  return value.replace(/\/+$/, "");
}

function getAlRedirectOrigin(): string {
  const explicitOrigin = process.env.AL_CANONICAL_ORIGIN?.trim();
  if (explicitOrigin) {
    return trimOrigin(explicitOrigin);
  }

  const explicitHost = process.env.AL_CANONICAL_HOST?.trim();
  if (explicitHost) {
    return `https://${explicitHost.replace(/:\d+$/, "")}`;
  }

  return "https://app.borelandops.com";
}

function redirectLegacyAlPath(request: NextRequest): NextResponse | null {
  const pathname = request.nextUrl.pathname;
  if (!LEGACY_AL_PATHS.some((pattern) => pattern.test(pathname))) {
    return null;
  }

  const redirectUrl = new URL(getAlRedirectOrigin());
  if (/^\/al(?:\/|$)/i.test(pathname)) {
    redirectUrl.pathname = pathname.replace(/^\/al/i, "") || "/";
  } else if (/^\/app(?:\/|$)/i.test(pathname)) {
    redirectUrl.pathname = pathname.replace(/^\/app/i, "") || "/";
  } else {
    redirectUrl.pathname = pathname;
  }
  redirectUrl.search = request.nextUrl.search;
  return NextResponse.redirect(redirectUrl, 308);
}

function shouldBlockByCountry(request: NextRequest): boolean {
  // This server callback authenticates Twilio's signature in its route handler.
  // Provider callbacks must not depend on the caller's geographic IP label.
  if (request.nextUrl.pathname === '/api/internal/team-alert-status') return false;
  const userAgent = request.headers.get("user-agent") ?? "";
  if (isPublicCrawler(userAgent)) return false;

  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase();
  if (!country) return false;

  return !ALLOWED_COUNTRIES.has(country);
}

function blockedCountryResponse(request: NextRequest): NextResponse {
  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase() ?? "UNKNOWN";
  const acceptsHtml = (request.headers.get("accept") ?? "").includes("text/html");

  if (acceptsHtml) {
    return new NextResponse(
      `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Access Restricted | Dominion Homes</title>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 24px;
        background: #f7f5ef;
        color: #2f2a22;
        font-family: Georgia, serif;
      }
      main {
        max-width: 640px;
        background: #fffdf8;
        border: 1px solid #ded8c8;
        border-radius: 18px;
        padding: 32px;
        box-shadow: 0 18px 48px rgba(47, 42, 34, 0.08);
      }
      h1 {
        margin: 0 0 12px;
        font-size: 32px;
      }
      p {
        line-height: 1.6;
        margin: 0 0 12px;
      }
      strong {
        color: #5c4720;
      }
    </style>
  </head>
  <body>
    <main>
      <h1>Access Restricted</h1>
      <p>Dominion Homes currently serves visitors located in the United States only.</p>
      <p>If you believe this is a mistake, please call or text 509-822-5460.</p>
      <p>Request country: <strong>${country}</strong></p>
    </main>
  </body>
</html>`,
      {
        status: 403,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      },
    );
  }

  return NextResponse.json(
    { error: "Access restricted to United States traffic", country, brand: "Dominion Homes" },
    { status: 403, headers: { "Cache-Control": "no-store" } },
  );
}

export function middleware(request: NextRequest) {
  if (shouldBlockByCountry(request)) {
    return blockedCountryResponse(request);
  }

  // Preserve existing operations links with parameters and nested paths.
  if (/^\/reviews\/?$/i.test(request.nextUrl.pathname) && !request.nextUrl.search &&
      (request.method === "GET" || request.method === "HEAD")) {
    return NextResponse.redirect(new URL("/#reviews", request.url), 307);
  }

  const legacyRedirect = redirectLegacyAlPath(request);
  if (legacyRedirect) {
    return legacyRedirect;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images|fonts|icons).*)"],
};
