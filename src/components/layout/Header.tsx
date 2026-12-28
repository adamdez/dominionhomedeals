import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/constants";
import { HeaderContactActions, HeaderMobileContactActions } from "@/components/layout/PathAwareContact";

const NAV = [
  { label: "How it works", href: "/how-we-work" },
  { label: "Selling soon", href: "/sell-my-house-fast-spokane" },
  { label: "Cash buyers", href: "/cash-home-buyers-spokane" },
  { label: "Local sales", href: "/stories" },
  { label: "Our area", href: "/neighborhoods" },
  { label: "About us", href: "/about" },
] as const;

const OPTIONS_NAV = [
  { label: "Selling soon", href: "#sell-soon" },
  { label: "Compare options", href: "#compare" },
  { label: "What to check", href: "#conversation-heading" },
  { label: "About us", href: "/about" },
] as const;

export function Header({ variant = "default" }: { variant?: "default" | "options" }) {
  const isSellerOptions = variant === "options";
  const navigation = isSellerOptions ? OPTIONS_NAV : NAV;
  const compact = isSellerOptions ? "lg:hidden" : "xl:hidden";

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-stone-200/70 bg-stone-50/95 py-3 backdrop-blur-md shadow-soft">
      <div className="mx-auto flex max-w-7xl items-center gap-1 lg:gap-5 pl-2 pr-1 min-[360px]:pl-4 min-[390px]:pl-5 min-[390px]:pr-2 sm:px-6 lg:px-8">
        <Link href="/" className="group mr-auto flex min-h-[44px] min-w-0 items-center gap-1.5 sm:gap-2.5">
          <Image
            src="/images/logo-mark.webp"
            alt=""
            width={36}
            height={36}
            className="h-6 w-6 shrink-0 transition-transform group-hover:scale-105 min-[360px]:h-8 min-[360px]:w-8 sm:h-9 sm:w-9"
            priority
            quality={82}
          />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-[14px] text-ink-600 min-[360px]:text-base">Dominion Homes</span>
            <span className="hidden min-[360px]:block text-[8px] font-bold uppercase tracking-[0.09em] text-forest-700 sm:text-[10px]">
              {isSellerOptions ? "Seller Options" : "Spokane & North Idaho"}
            </span>
          </div>
        </Link>

        <nav className={`hidden items-center gap-4 whitespace-nowrap xl:gap-5 ${isSellerOptions ? "lg:flex" : "xl:flex"}`}>
          {navigation.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink-600 transition-colors hover:text-forest-600"
            >
              {link.label}
            </Link>
          ))}
          <HeaderContactActions
            actionHref={isSellerOptions ? "#get-options" : undefined}
            actionLabel={isSellerOptions ? "Request a call" : undefined}
          />
        </nav>

        <a
          href={`tel:+1${SITE.phone.replace(/\D/g, "")}`}
          aria-label={`Call Dominion Homes at ${SITE.phone}`}
          className={`${compact} inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-[5px] bg-forest-700 px-1.5 text-[13px] min-[360px]:text-sm font-bold text-white hover:bg-forest-600 focus-visible:ring-forest-700 min-[380px]:px-2.5 min-[380px]:text-base`}
        >
          {SITE.phone}
        </a>
        <details className={`group relative shrink-0 ${compact}`}>
          <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg focus-visible:ring-forest-700">
            <span className="sr-only">Menu</span>
            <div className="flex flex-col gap-[5px]">
              <span className="h-[2px] w-5 bg-ink-500 transition-transform duration-200 group-open:translate-y-[7px] group-open:rotate-45" />
              <span className="h-[2px] w-5 bg-ink-500 transition-opacity duration-200 group-open:opacity-0" />
              <span className="h-[2px] w-5 bg-ink-500 transition-transform duration-200 group-open:-translate-y-[7px] group-open:-rotate-45" />
            </div>
          </summary>
          <nav className="absolute right-0 top-[calc(100%+0.75rem)] flex max-h-[calc(100dvh-5rem)] w-[min(20rem,calc(100vw-2.5rem))] flex-col gap-1 overflow-y-auto rounded-2xl border border-stone-200 bg-stone-50 p-3 shadow-elevated">
            {navigation.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex min-h-[44px] items-center rounded-lg px-4 py-2.5 text-[15px] font-medium text-ink-500 hover:bg-forest-50"
              >
                {link.label}
              </Link>
            ))}
            <HeaderMobileContactActions
              actionHref={isSellerOptions ? "#get-options" : undefined}
              actionLabel={isSellerOptions ? "Request a call" : undefined}
            />
          </nav>
        </details>
      </div>
    </header>
  );
}
