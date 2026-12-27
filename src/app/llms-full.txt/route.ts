import { SELL_PAGE_FAQS, SITE } from "@/lib/constants";
import { SELLER_SEO_PAGES, sellerBusinessSummary, sellerReadingList } from "@/lib/seller-seo-pages";
import { getAllSlugs, NEIGHBORHOODS } from "@/lib/neighborhoods";
import { areaGuide, areaQuestion } from "@/lib/area-resources";

const body = `# Dominion Homes

${sellerBusinessSummary}

## Selling options
${sellerReadingList}

## Questions before accepting an offer
${SITE.url}/sell

${SELL_PAGE_FAQS.map(({ q, a }) => `Q: ${q}\nA: ${a}`).join("\n\n")}

${SELLER_SEO_PAGES.map(page => `## ${page.title}
${SITE.url}/${page.slug}

${page.intro} ${page.directAnswer}

${page.proofAngle}
Local reference: [${page.source.label}](${page.source.href})

${page.faqs.map(faq => `Q: ${faq.q}\nA: ${faq.a}`).join("\n\n")}`).join("\n\n")}

## Local seller questions
${getAllSlugs().map(slug => {
 const [question, answer] = areaQuestion(slug);
 const guide = areaGuide(slug);
 return `### ${NEIGHBORHOODS[slug].name} · ${NEIGHBORHOODS[slug].state}
${SITE.url}/neighborhoods/${slug}
Q: ${question}
A: ${answer}
[${guide.label}](${SITE.url}${guide.href})`;
}).join("\n\n")}

[Sitemap](${SITE.url}/sitemap.xml)
`;

export function GET() {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "index, follow",
      "Link": `<${SITE.url}/llms-full.txt>; rel="canonical", <${SITE.url}/sitemap.xml>; rel="sitemap"`,
    },
  });
}
