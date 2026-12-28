"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/constants";

interface SellStickyBarProps {
  actionHref?: string;
  actionLabel?: string;
}

export function SellStickyBar({
  actionHref = "#get-offer",
  actionLabel = "Request a call",
}: SellStickyBarProps = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const form = document.getElementById(actionHref.slice(1));
    if (!form || !("IntersectionObserver" in window)) return;
    // Do not show a second set of actions over the contact choices or the form.
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setInView(visible.size > 0);
    });
    observer.observe(form);
    const choices = document.getElementById("direct-contact");
    if (choices) observer.observe(choices);
    return () => observer.disconnect();
  }, [actionHref]);
  const phoneClean = SITE.phone.replace(/\D/g, "");

  return (
    <>
      <div aria-hidden="true" className="h-24 md:hidden" />
      <div hidden={inView} className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3">
          <a
            href={`tel:${phoneClean}`}
            className="min-w-[44%] rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-center text-sm font-semibold text-ink-600 shadow-sm transition-colors hover:border-forest-300 hover:text-forest-700"
          >
            Call {SITE.phone}
          </a>
          <a href={actionHref} className="btn-primary flex-1 !px-4 !py-3 text-sm">
            {actionLabel}
          </a>
        </div>
      </div>
    </>
  );
}
