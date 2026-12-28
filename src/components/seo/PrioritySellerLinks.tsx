import Link from "next/link";

const PRIORITY_SELLER_LINKS = [
  {
    title: "Selling quickly in Spokane",
    href: "/sell-my-house-fast-spokane",
    text: "What can hold up closing even with a cash buyer?",
  },
  {
    title: "Spokane cash buyers",
    href: "/cash-home-buyers-spokane",
    text: "Who’s paying for the house and how can you check?",
  },
  {
    title: "Selling in Coeur d’Alene",
    href: "/sell-my-house-fast-coeur-d-alene",
    text: "What should you check before you set a moving date?",
  },
  {
    title: "How we price an offer",
    href: "/how-we-calculate-cash-offers-spokane-cda",
    text: "How much does a roof leak matter?",
  },
  {
    title: "Selling as is",
    href: "/sell/as-is",
    text: "Can you leave furniture behind?",
  },
  {
    title: "Probate in Spokane",
    href: "/sell-house-probate-spokane",
    text: "Who can sign for the estate?",
  },
  {
    title: "Unpaid property taxes",
    href: "/sell-house-with-back-taxes-spokane",
    text: "Can the closing office pay the county from the sale?",
  },
  {
    title: "Two local sales",
    href: "/stories",
    text: "What happened when another investor took our place?",
  },
] as const;

type PrioritySellerLinksProps = {
  eyebrow?: string;
  title?: string;
  intro?: string;
  className?: string;
};

export function PrioritySellerLinks({
  eyebrow = "Seller guides",
  title = "Questions about your house",
  intro = "",
  className = "border-y border-stone-200 bg-white",
}: PrioritySellerLinksProps) {
  return (
    <section className={className}>
      <div className="section-wrap">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-forest-500">{eyebrow}</p>
            <h2 className="mt-2 font-display text-display text-ink-600 text-balance">{title}</h2>
            {intro && <p className="mt-4 text-base leading-relaxed text-ink-400">{intro}</p>}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PRIORITY_SELLER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex h-full flex-col rounded-xl border border-stone-200 bg-stone-50 p-5 transition hover:border-amber-300 hover:bg-amber-50"
              >
                <h3 className="font-display text-lg leading-tight text-ink-600 group-hover:text-ink-700">
                  {link.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-400">{link.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
